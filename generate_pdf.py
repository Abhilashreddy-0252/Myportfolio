import os

pdf_content = """%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R 6 0 R] /Count 2 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /MediaBox [0 0 612 792] /Contents 7 0 R >>
endobj
4 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
6 0 obj
<< /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /MediaBox [0 0 612 792] /Contents 8 0 R >>
endobj
7 0 obj
<< /Length 1250 >>
stream
BT
/F1 20 Tf
180 740 Td
(ABHILASH REDDY GURRALA) Tj
0 -25 Td
/F2 10 Tf
-80 0 Td
(Phone: +91 9951815137 | Email: abhilashreddyit09@gmail.com | Telangana, India) Tj
0 -15 Td
(LinkedIn: linkedin.com/in/abhilash-reddy-gurrala | GitHub: github.com/Abhilashreddy-0252) Tj
0 -30 Td
/F1 12 Tf
-70 0 Td
(PROFESSIONAL SUMMARY) Tj
0 -15 Td
/F2 10 Tf
(Final-year Information Technology student with hands-on experience in Python, Django, SQL, and) Tj
0 -13 Td
(full-stack web development. Passionate about software development and currently strengthening Data) Tj
0 -13 Td
(Structures and Algorithms. Eager to contribute to a dynamic software engineering team.) Tj
0 -25 Td
/F1 12 Tf
(TECHNICAL SKILLS) Tj
0 -15 Td
/F2 10 Tf
(Programming: Python, C programming | Web: HTML5, CSS3, JavaScript | Framework: Django) Tj
0 -13 Td
(Database: SQL | Core: DSA, OOP | Version Control: GitHub | Tools: MS Word, PowerPoint, Excel) Tj
0 -25 Td
/F1 12 Tf
(EDUCATION) Tj
0 -15 Td
/F2 10 Tf
(B.Tech, Information Technology, Teegala Krishna Reddy Engineering College) Tj
0 -13 Td
(CGPA: 8.40/10 | Expected Graduation: 2027) Tj
0 -25 Td
/F1 12 Tf
(PROJECTS) Tj
0 -15 Td
/F1 11 Tf
(Live Login Anomaly Detector) Tj
0 -13 Td
/F2 10 Tf
(- Developed a Live Login Anomaly Detector using Python to identify suspicious login activities in real time.) Tj
0 -13 Td
(- Implemented machine learning techniques to detect unusual login behaviour based on activity patterns.) Tj
0 -13 Td
(- Designed features such as IP tracking, login time analysis, and failed login attempt monitoring.) Tj
0 -20 Td
/F1 11 Tf
(Face Recognition System) Tj
0 -13 Td
/F2 10 Tf
(- Developed a Face Recognition System using Python and AI/ML techniques for accurate user identification.) Tj
0 -13 Td
(- Implemented image processing and facial feature extraction using OpenCV and ML algorithms.) Tj
0 -13 Td
(- Trained the model to recognize and verify multiple users with improved accuracy.) Tj
0 -25 Td
/F1 12 Tf
(INTERNSHIP) Tj
0 -15 Td
/F1 11 Tf
(Full Stack Web Development with AI Tools - Edunet Foundation & TASKAI) Tj
0 -13 Td
/F2 10 Tf
(- Completed a 6-week Full Stack Web Development training covering Python, Django, HTML, CSS, SQL, Git.) Tj
ET
endstream
endobj
8 0 obj
<< /Length 650 >>
stream
BT
/F1 12 Tf
50 740 Td
(CERTIFICATIONS) Tj
0 -20 Td
/F2 10 Tf
(- Full Stack Web Development with AI Tools - Edunet Foundation & TASKAI) Tj
0 -15 Td
(- Skills Passport - EY & Microsoft) Tj
0 -15 Td
(- Oracle Cloud Infrastructure - AI Foundations Associate (2025)) Tj
0 -15 Td
(- Micro-Certification - Welcome to ServiceNow) Tj
0 -15 Td
(- ServiceNow Certified Implementation Specialist - Data Foundations (CMDB & CSDM) (June 2026)) Tj
0 -30 Td
/F1 12 Tf
(SOFT SKILLS) Tj
0 -20 Td
/F2 10 Tf
(Problem Solving * Communication * Team Collaboration * Time Management * Continuous Learning) Tj
ET
endstream
endobj
xref
0 9
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000123 00000 n 
0000000257 00000 n 
0000000325 00000 n 
0000000388 00000 n 
0000000522 00000 n 
0000001824 00000 n 
trailer
<< /Size 9 /Root 1 0 R >>
startxref
2526
%%EOF
"""

paths = [
    r"c:\Users\reddy\OneDrive\Pictures\Documents\Myprotofolio\resume.pdf",
    r"c:\Users\reddy\OneDrive\Pictures\Documents\Myprotofolio\frontend\public\resume.pdf",
    r"c:\Users\reddy\OneDrive\Pictures\Documents\Myprotofolio\backend\uploads\resume.pdf",
    r"c:\Users\reddy\myprotfolio\resume.pdf"
]

for p in paths:
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="latin-1") as f:
        f.write(pdf_content)

print("PDF resume generated successfully across all paths!")
