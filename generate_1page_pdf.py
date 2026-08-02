import os

# Build exact 1-page PDF stream fitting all resume contents precisely on 1 page (792 pt height)
pdf_content = """%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /MediaBox [0 0 612 792] /Contents 6 0 R >>
endobj
4 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
6 0 obj
<< /Length 2650 >>
stream
BT
/F1 16 Tf
180 755 Td
(ABHILASH REDDY GURRALA) Tj
0 -18 Td
/F2 9 Tf
-105 0 Td
(Phone: +91 9951815137 | Email: abhilashreddyit09@gmail.com | Telangana, India) Tj
0 -12 Td
(LinkedIn: www.linkedin.com/in/abhilash-reddy-gurrala | GitHub: github.com/Abhilashreddy-0252) Tj
0 -20 Td
/F1 10 Tf
-25 0 Td
(PROFESSIONAL SUMMARY) Tj
0 -12 Td
/F2 8.5 Tf
(Final-year Information Technology student with hands-on experience in Java, Python, Django, SQL, and full-stack) Tj
0 -11 Td
(web development. Passionate about software development and currently strengthening Data Structures and) Tj
0 -11 Td
(Algorithms in Java. Eager to contribute to a dynamic software engineering team.) Tj
0 -18 Td
/F1 10 Tf
(TECHNICAL SKILLS) Tj
0 -12 Td
/F2 8.5 Tf
(Programming: Java, Python, C programming | Web: HTML5, CSS3, java Script | Framework: Django | Database: SQL) Tj
0 -11 Td
(Core: DSA (Learning), OOP | Version Control: GitHub | Tools: MS Word, Microsoft PowerPoint ,Excel) Tj
0 -18 Td
/F1 10 Tf
(EDUCATION) Tj
0 -12 Td
/F1 9 Tf
(B.Tech, Information Technology, Teegala Krishna Reddy Engineering College) Tj
0 -11 Td
/F2 8.5 Tf
(CGPA: 8.40/10 | Expected Graduation: 2027) Tj
0 -18 Td
/F1 10 Tf
(PROJECTS) Tj
0 -12 Td
/F1 9 Tf
(Live Login Anomaly Detector) Tj
0 -11 Td
/F2 8.5 Tf
(- Developed a Live Login Anomaly Detector using Python to identify suspicious login activities in real time.) Tj
0 -11 Td
(- Implemented machine learning techniques to detect unusual login behaviour based on user activity patterns.) Tj
0 -11 Td
(- Designed features such as IP tracking, login time analysis, and failed login attempt monitoring.) Tj
0 -11 Td
(- Improved cybersecurity and problem-solving skills through real-time project development.) Tj
0 -14 Td
/F1 9 Tf
(Face Recognition System) Tj
0 -11 Td
/F2 8.5 Tf
(- Developed a Face Recognition System using Python and AI/ML techniques for accurate user identification.) Tj
0 -11 Td
(- Implemented image processing and facial feature extraction using OpenCV and machine learning algorithms.) Tj
0 -11 Td
(- Trained the model to recognize and verify multiple users with improved accuracy.) Tj
0 -11 Td
(- Designed a real-time face detection system for security and attendance management applications.) Tj
0 -18 Td
/F1 10 Tf
(INTERNSHIP) Tj
0 -12 Td
/F1 9 Tf
(Full Stack Web Development with AI Tools - Edunet Foundation & TASKAI) Tj
0 -11 Td
/F2 8.5 Tf
(* Completed a 6-week Full Stack Web Development with AI Tools training covering Python, Django, HTML, CSS, SQL, Git,) Tj
0 -11 Td
(  and AI-assisted development.) Tj
0 -18 Td
/F1 10 Tf
(CERTIFICATIONS) Tj
0 -12 Td
/F2 8.5 Tf
(* Full Stack Web Development with AI Tools - Edunet Foundation & TASKAI) Tj
0 -11 Td
(* Skills Passport - EY & Microsoft) Tj
0 -11 Td
(* Oracle Cloud Infrastructure - AI Foundations Associate (2025)) Tj
0 -11 Td
(* Micro-Certification - Welcome to ServiceNow) Tj
0 -11 Td
(* ServiceNow Certified Implementation Specialist - Data Foundations (CMDB & CSDM) (June 2026)) Tj
0 -18 Td
/F1 10 Tf
(SOFT SKILLS) Tj
0 -12 Td
/F2 8.5 Tf
(Problem Solving * Communication * Team Collaboration * Time Management * Continuous Learning) Tj
ET
endstream
endobj
xref
0 7
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000227 00000 n 
0000000295 00000 n 
0000000358 00000 n 
trailer
<< /Size 7 /Root 1 0 R >>
startxref
3060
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

print("Exact 1-page PDF resume created successfully!")
