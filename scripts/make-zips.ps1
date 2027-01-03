# Builds deploy/dist/jumoim-node.zip from the prepared standalone bundle in deploy/dist/node-build.
# (The static-export route is no longer offered: /admin and /api/admin/* need a Node runtime.)
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem

$root = (Get-Location).Path
$src = (Resolve-Path -LiteralPath 'deploy\dist\node-build').Path
$zipFull = Join-Path $root 'deploy\dist\jumoim-node.zip'
if (Test-Path -LiteralPath $zipFull) { Remove-Item -LiteralPath $zipFull -Force }
$archive = [System.IO.Compression.ZipFile]::Open($zipFull, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    foreach ($file in (Get-ChildItem -LiteralPath $src -Recurse -File)) {
        $rel = $file.FullName.Substring($src.Length + 1).Replace('\', '/')
        [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $file.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal)
    }
}
finally { $archive.Dispose() }
$reader = [System.IO.Compression.ZipFile]::OpenRead($zipFull)
$count = $reader.Entries.Count
$sample = ($reader.Entries | Select-Object -First 3 | ForEach-Object { $_.FullName }) -join ', '
$reader.Dispose()
"jumoim-node.zip -> {0} MB, {1} entries, sample: {2}" -f [math]::Round((Get-Item -LiteralPath $zipFull).Length / 1MB, 2), $count, $sample