# Creates a pre-change backup OUTSIDE the project: D:\JUMOIM_SYSTEM\_backups\jumoim-production-<timestamp>
# Excludes .env*, credentials, .git, node_modules, .next, out, deploy\dist, build caches.
param([string]$ProjectDir = 'D:\JUMOIM_SYSTEM\jumoim-production')
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem

$ts = Get-Date -Format 'yyyyMMdd-HHmmss'
$backupRoot = 'D:\JUMOIM_SYSTEM\_backups'
$dest = Join-Path $backupRoot ("jumoim-production-" + $ts)
$files = Join-Path $dest 'files'
New-Item -ItemType Directory -Force -Path $files | Out-Null

# 1) copy tree (robocopy handles long paths and is resumable)
$excludeDirs = @('node_modules', '.next', '.git', 'out', (Join-Path $ProjectDir 'deploy\dist'))
$excludeFiles = @('.env', '.env.*', '*.tsbuildinfo')
$args = @($ProjectDir, $files, '/E', '/XD') + $excludeDirs + @('/XF') + $excludeFiles + @('/NFL', '/NDL', '/NJH', '/NJS', '/NP', '/R:1', '/W:1')
& robocopy @args | Out-Null
if ($LASTEXITCODE -gt 7) { throw "robocopy failed with exit code $LASTEXITCODE" }

# 2) record Git baseline (metadata only - no history is packed)
Push-Location $ProjectDir
$baseline = New-Object System.Collections.Generic.List[string]
$baseline.Add("Project: $ProjectDir")
$baseline.Add("Backup created: $ts")
$baseline.Add("Branch: " + (git branch --show-current))
$baseline.Add("HEAD: " + (git rev-parse HEAD))
$baseline.Add("HEAD subject: " + (git log -1 --format='%s'))
$baseline.Add("")
$baseline.Add("--- git log -5 ---")
foreach ($line in (git log -5 --oneline)) { $baseline.Add($line) }
$baseline.Add("")
$baseline.Add("--- git status --short ---")
foreach ($line in (git status --short)) { $baseline.Add($line) }
$baseline.Add("")
$baseline.Add("--- git diff --stat (working tree vs HEAD) ---")
foreach ($line in (git diff --stat)) { $baseline.Add($line) }
$baseline.Add("")
$tracked = git ls-files
$baseline.Add("--- git ls-files (" + ($tracked | Measure-Object).Count + " tracked files) ---")
foreach ($line in $tracked) { $baseline.Add($line) }
Pop-Location
[System.IO.File]::WriteAllText((Join-Path $dest 'GIT_BASELINE.txt'), ($baseline -join "`r`n"), (New-Object System.Text.UTF8Encoding($false)))

# 3) zip the backup folder (forward-slash entry names)
$zipPath = $dest + '.zip'
if (Test-Path -LiteralPath $zipPath) { Remove-Item -LiteralPath $zipPath -Force }
$src = (Resolve-Path -LiteralPath $dest).Path
$archive = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    foreach ($file in (Get-ChildItem -LiteralPath $src -Recurse -File)) {
        $rel = $file.FullName.Substring($src.Length + 1).Replace('\', '/')
        [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $file.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal)
    }
}
finally { $archive.Dispose() }

$count = (Get-ChildItem -LiteralPath $src -Recurse -File | Measure-Object).Count
$sizeMb = [math]::Round((Get-Item -LiteralPath $zipPath).Length / 1MB, 1)
"backup folder: $dest"
"backup zip:    $zipPath  ($sizeMb MB, $count files)"