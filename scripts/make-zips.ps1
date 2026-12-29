# Builds deploy/dist/jumoim-static.zip (from out/) and jumoim-node.zip (from deploy/dist/node-build/)
# Entry names use forward slashes so Linux unzip extracts correct paths.
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem

function New-ZipFromFolder {
    param([string]$SourceDir, [string]$ZipPath)
    $root = (Get-Location).Path
    $src = (Resolve-Path -LiteralPath $SourceDir).Path
    $zipFull = Join-Path $root $ZipPath
    if (Test-Path -LiteralPath $zipFull) { Remove-Item -LiteralPath $zipFull -Force }
    $dir = Split-Path -Parent $zipFull
    if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
    $archive = [System.IO.Compression.ZipFile]::Open($zipFull, [System.IO.Compression.ZipArchiveMode]::Create)
    try {
        $files = Get-ChildItem -LiteralPath $src -Recurse -File
        foreach ($file in $files) {
            $rel = $file.FullName.Substring($src.Length + 1).Replace('\', '/')
            [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $file.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal)
        }
    }
    finally { $archive.Dispose() }
    $info = Get-Item -LiteralPath $zipFull
    $count = 0
    $reader = [System.IO.Compression.ZipFile]::OpenRead($zipFull)
    $count = $reader.Entries.Count
    $sample = ($reader.Entries | Select-Object -First 3 | ForEach-Object { $_.FullName }) -join ', '
    $reader.Dispose()
    "{0} -> {1} MB, {2} entries, sample: {3}" -f (Split-Path -Leaf $zipFull), [math]::Round($info.Length / 1MB, 2), $count, $sample
}

New-ZipFromFolder -SourceDir 'out' -ZipPath 'deploy\dist\jumoim-static.zip'
New-ZipFromFolder -SourceDir 'deploy\dist\node-build' -ZipPath 'deploy\dist\jumoim-node.zip'