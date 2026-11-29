$word = New-Object -ComObject Word.Application
$word.Visible = $false
$doc = $word.Documents.Open('C:\Users\cruze\OneDrive\Documentos\Default Project\Tangram_Zorro_Ejercicios.rtf')
$doc.SaveAs('C:\Users\cruze\OneDrive\Documentos\Default Project\Tangram_Zorro_Ejercicios.pdf', 17)
$doc.Close()
$word.Quit()
Write-Host "Conversión completada"