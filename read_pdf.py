import sys
import pypdf

reader = pypdf.PdfReader(sys.argv[1])
for page in reader.pages:
    print(page.extract_text())
