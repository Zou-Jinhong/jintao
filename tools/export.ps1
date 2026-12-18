param(
 [string]$Krita='D:\Krita\Krita (x64)\bin\krita.exe',
 [string]$Libre='D:\Aseprite\LibreSprite\libresprite.exe',
 [string]$Blender='D:\steam\steamapps\common\Blender\blender.exe',
 [string]$Python='python',
 [switch]$Generate
)
$ErrorActionPreference='Stop'
Set-Location (Split-Path $PSScriptRoot)
function Invoke-ArtExport($exe,$params){
 $p=Start-Process -FilePath $exe -ArgumentList $params -PassThru -WindowStyle Hidden -Wait
 if($p.ExitCode -ne 0){throw "$exe failed"}
}
if($Generate){
 New-Item -ItemType Directory .work -Force | Out-Null
 & $Python tools/pixels.py
 if ($LASTEXITCODE) {throw 'Drawing failed'}
 Invoke-ArtExport $Libre '-b .work/mopan.png --save-as art/Mopan.aseprite'
 Invoke-ArtExport $Krita '--export --export-filename art/Loess.kra art/Loess.ora'
 & $Blender -b -t 4 --python-exit-code 1 -P tools/courtyard.py
}else{
 & $Blender -b art/Courtyard.blend -t 4 --python-exit-code 1 --python-expr "import bpy,os; bpy.ops.export_scene.gltf(filepath=os.path.abspath('assets/yard.glb'),export_format='GLB')"
}
if ($LASTEXITCODE) {throw 'Blender failed'}
Invoke-ArtExport $Libre '-b art/Mopan.aseprite --save-as assets/mopan.png'
Invoke-ArtExport $Krita '--export --export-filename assets/sand.png art/Loess.kra'
node -e "let fs=require('fs');fs.writeFileSync('assets/yard.gz',require('zlib').gzipSync(fs.readFileSync('assets/yard.glb')))"

