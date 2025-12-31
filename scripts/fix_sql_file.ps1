
$sqlFile = "nhmis.sql"
$outFile = "nhmis_complete.sql"

if (-not (Test-Path $sqlFile)) {
    Write-Host "Error: $sqlFile not found."
    exit 1
}

$header = @"
USE [master]
GO
IF EXISTS (SELECT name FROM sys.databases WHERE name = N'nhmis')
BEGIN
    ALTER DATABASE [nhmis] SET SINGLE_USER WITH ROLLBACK IMMEDIATE
    DROP DATABASE [nhmis]
END
GO
CREATE DATABASE [nhmis]
GO
USE [nhmis]
GO
"@

$header | Out-File $outFile -Encoding UTF8
Get-Content $sqlFile | Out-File $outFile -Encoding UTF8 -Append
Write-Host "Successfully created $outFile with database creation logic."
