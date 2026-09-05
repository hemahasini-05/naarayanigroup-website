from flask import Flask, jsonify, request, send_from_directory

app = Flask(__name__, static_folder='.', static_url_path='')

roles = [
    {
        "title": "Mechanical Design Engineer", "category": "Engineering", "icon": "⚙", "description": "Design and develop mechanical components and systems for real-world products.", "level": "Mid-level", "salary": "$82k – $118k", "skills": ["AutoCAD", "SolidWorks", "GD&T"],
        "responsibilities": ["Create detailed 3D models and manufacturing drawings", "Collaborate with manufacturing and quality teams", "Validate designs through testing and iteration"], "qualifications": "Bachelor's degree in Mechanical Engineering or a related discipline.", "entry": "0–2 years with CAD projects, internships, or relevant coursework.", "progression": "Senior Design Engineer → Lead Engineer → Engineering Manager", "related": ["CAD Engineer", "Manufacturing Engineer", "Automotive Engineer"]
    },
    {
        "title": "Manufacturing Engineer", "category": "Engineering", "icon": "⌘", "description": "Improve manufacturing processes, quality, and productivity across the production floor.", "level": "Mid-level", "salary": "$78k – $112k", "skills": ["CNC", "Lean Manufacturing", "Quality Control"],
        "responsibilities": ["Optimize production workflows and tooling", "Track process capability and root-cause issues", "Partner with operators to improve safety and throughput"], "qualifications": "Engineering degree with experience in production environments.", "entry": "Internship, co-op, or 1–3 years in manufacturing operations.", "progression": "Senior Manufacturing Engineer → Plant Manager → Operations Director", "related": ["Mechanical Design Engineer", "CAD Engineer", "Project Manager"]
    },
    {
        "title": "Automotive Engineer", "category": "Engineering", "icon": "◈", "description": "Work on vehicle design, performance, and engineering systems from concept to road.", "level": "Mid-level", "salary": "$84k – $125k", "skills": ["Automotive Design", "CAD", "Thermodynamics"],
        "responsibilities": ["Develop and test vehicle systems", "Analyze performance against safety requirements", "Coordinate design reviews with cross-functional teams"], "qualifications": "Bachelor's degree in Mechanical, Automotive, or Electrical Engineering.", "entry": "Automotive projects, CAD portfolio, and strong fundamentals in mechanics.", "progression": "Senior Automotive Engineer → Systems Lead → Chief Engineer", "related": ["Mechanical Design Engineer", "EV Engineer", "Aerospace Engineer"]
    },
    {
        "title": "CAD Engineer", "category": "Engineering", "icon": "▱", "description": "Create accurate 2D drawings and production-ready 3D CAD models.", "level": "Entry-level", "salary": "$58k – $86k", "skills": ["AutoCAD", "SolidWorks", "3D Modeling"],
        "responsibilities": ["Translate concepts into precise CAD models", "Maintain drawing standards and design libraries", "Review drawings for manufacturability"], "qualifications": "Associate or bachelor's degree in engineering or design.", "entry": "CAD certification, technical drawing knowledge, and a portfolio of models.", "progression": "Design Engineer → Senior CAD Engineer → Design Lead", "related": ["Mechanical Design Engineer", "3D Designer", "Manufacturing Engineer"]
    },
    {
        "title": "Robotics Engineer", "category": "Engineering", "icon": "✦", "description": "Build intelligent robotic systems that automate complex physical tasks.", "level": "Mid-level", "salary": "$92k – $140k", "skills": ["Robotics", "Python", "Control Systems"],
        "responsibilities": ["Integrate sensors, actuators, and motion systems", "Develop and test robot behaviors", "Document system performance and safety controls"], "qualifications": "Engineering degree with robotics, controls, or embedded systems experience.", "entry": "Robotics projects, programming fundamentals, and hands-on prototyping.", "progression": "Senior Robotics Engineer → Robotics Architect → R&D Director", "related": ["AI Engineer", "Mechanical Design Engineer", "Aerospace Engineer"]
    },
    {
        "title": "Aerospace Engineer", "category": "Engineering", "icon": "△", "description": "Design high-performance aircraft and aerospace systems under demanding constraints.", "level": "Senior-level", "salary": "$105k – $158k", "skills": ["CATIA", "Aerospace Design", "Simulation"],
        "responsibilities": ["Model and evaluate aerospace structures", "Run simulations against flight requirements", "Coordinate compliance and technical reviews"], "qualifications": "Bachelor's or master's degree in Aerospace or Mechanical Engineering.", "entry": "Strong mechanics, materials, CAD, and simulation background.", "progression": "Senior Aerospace Engineer → Program Lead → Chief Engineer", "related": ["Automotive Engineer", "CAE Engineer", "Robotics Engineer"]
    },
    {
        "title": "Software Engineer", "category": "Technology", "icon": "</>", "description": "Build reliable software products that solve meaningful customer problems.", "level": "Mid-level", "salary": "$105k – $168k", "skills": ["Python", "JavaScript", "System Design"],
        "responsibilities": ["Ship maintainable product features", "Review code and improve engineering quality", "Collaborate with product and design partners"], "qualifications": "Computer Science degree or equivalent practical experience.", "entry": "Programming portfolio, data structures, and a working understanding of web systems.", "progression": "Senior Software Engineer → Staff Engineer → Engineering Manager", "related": ["Cloud Engineer", "Web Developer", "AI Engineer"]
    },
    {
        "title": "Data Analyst", "category": "Technology", "icon": "◒", "description": "Turn business data into clear insights that help teams make better decisions.", "level": "Entry-level", "salary": "$68k – $98k", "skills": ["SQL", "Python", "Data Visualization"],
        "responsibilities": ["Build dashboards and recurring reports", "Find trends and anomalies in business data", "Translate findings into clear recommendations"], "qualifications": "Degree or experience in analytics, statistics, business, or a related field.", "entry": "SQL fluency, spreadsheet skills, and a portfolio of analysis projects.", "progression": "Senior Analyst → Analytics Lead → Data Product Manager", "related": ["AI Engineer", "Business Analyst", "Marketing Analyst"]
    },
    {
        "title": "AI Engineer", "category": "Technology", "icon": "✧", "description": "Develop intelligent systems that learn from data and improve how products work.", "level": "Senior-level", "salary": "$125k – $190k", "skills": ["Python", "Machine Learning", "TensorFlow"],
        "responsibilities": ["Train and evaluate production machine-learning models", "Build reliable data and inference pipelines", "Monitor model quality, safety, and performance"], "qualifications": "Strong software engineering and machine-learning foundation.", "entry": "Applied ML projects, Python fluency, and statistics fundamentals.", "progression": "Senior AI Engineer → ML Architect → Head of AI", "related": ["Data Analyst", "Software Engineer", "Robotics Engineer"]
    },
    {
        "title": "Cybersecurity Analyst", "category": "Technology", "icon": "◇", "description": "Protect systems and people by detecting, investigating, and preventing cyber threats.", "level": "Mid-level", "salary": "$86k – $132k", "skills": ["Threat Detection", "SIEM", "Network Security"],
        "responsibilities": ["Monitor security events and investigate incidents", "Strengthen security controls and procedures", "Communicate risk clearly to technical and business teams"], "qualifications": "Security certification or experience in IT, networking, or systems.", "entry": "Networking fundamentals, security labs, and familiarity with Linux.", "progression": "Senior Analyst → Security Engineer → Security Architect", "related": ["Cloud Engineer", "Software Engineer", "Data Analyst"]
    },
    {
        "title": "Cloud Engineer", "category": "Technology", "icon": "☁", "description": "Design and operate scalable cloud infrastructure for modern digital products.", "level": "Mid-level", "salary": "$98k – $155k", "skills": ["AWS", "Terraform", "Kubernetes"],
        "responsibilities": ["Automate infrastructure and deployment workflows", "Improve reliability, cost, and observability", "Build secure cloud environments for product teams"], "qualifications": "Cloud certification or hands-on infrastructure experience.", "entry": "Linux, networking, scripting, and a deployed cloud project.", "progression": "Senior Cloud Engineer → Platform Architect → VP Infrastructure", "related": ["Software Engineer", "Cybersecurity Analyst", "Web Developer"]
    },
    {
        "title": "Web Developer", "category": "Technology", "icon": "⌘", "description": "Create fast, accessible, and engaging experiences for the web.", "level": "Entry-level", "salary": "$72k – $112k", "skills": ["HTML/CSS", "JavaScript", "React"],
        "responsibilities": ["Build responsive interfaces from designs", "Improve performance and accessibility", "Work with APIs and content systems"], "qualifications": "Portfolio demonstrating polished, responsive web work.", "entry": "HTML, CSS, JavaScript, and Git fundamentals.", "progression": "Senior Developer → Frontend Lead → Engineering Manager", "related": ["Software Engineer", "UI/UX Designer", "Cloud Engineer"]
    },
    {
        "title": "UI/UX Designer", "category": "Design", "icon": "✎", "description": "Shape intuitive digital experiences through research, systems, and visual craft.", "level": "Mid-level", "salary": "$82k – $128k", "skills": ["Figma", "User Research", "Prototyping"],
        "responsibilities": ["Translate user needs into clear flows", "Create prototypes and test design decisions", "Build consistent, accessible interface systems"], "qualifications": "Portfolio showing user-centered thinking and strong visual design.", "entry": "Case studies covering research, iteration, and final interface decisions.", "progression": "Senior Product Designer → Design Lead → Design Director", "related": ["Product Designer", "Web Developer", "Business Analyst"]
    },
    {
        "title": "Product Designer", "category": "Design", "icon": "◫", "description": "Connect customer problems, product strategy, and elegant end-to-end experiences.", "level": "Senior-level", "salary": "$98k – $150k", "skills": ["Figma", "Design Systems", "Product Strategy"],
        "responsibilities": ["Own design from discovery to launch", "Partner with product and engineering leadership", "Measure and improve the customer experience"], "qualifications": "Strong product design portfolio with shipped work.", "entry": "End-to-end case study, systems thinking, and collaborative communication.", "progression": "Lead Product Designer → Design Manager → VP Design", "related": ["UI/UX Designer", "Product Manager", "3D Designer"]
    },
    {
        "title": "3D Designer", "category": "Design", "icon": "◈", "description": "Create expressive three-dimensional visuals for products, brands, and digital worlds.", "level": "Entry-level", "salary": "$62k – $95k", "skills": ["Blender", "3D Modeling", "Motion Design"],
        "responsibilities": ["Model and render high-quality 3D assets", "Explore visual concepts with art and marketing teams", "Prepare assets for digital and physical outputs"], "qualifications": "Portfolio demonstrating modeling, lighting, and composition.", "entry": "Strong fundamentals in form, materials, and a 3D toolset.", "progression": "Senior 3D Designer → Art Director → Creative Director", "related": ["UI/UX Designer", "Product Designer", "CAD Engineer"]
    },
    {
        "title": "Business Analyst", "category": "Business", "icon": "◍", "description": "Clarify complex business needs and turn them into focused, measurable action.", "level": "Mid-level", "salary": "$74k – $112k", "skills": ["SQL", "Process Mapping", "Stakeholder Management"],
        "responsibilities": ["Document requirements and business processes", "Analyze performance and identify opportunities", "Align stakeholders around practical solutions"], "qualifications": "Business, analytics, or industry experience with strong communication.", "entry": "Structured problem solving, spreadsheets, and presentation skills.", "progression": "Senior Business Analyst → Strategy Lead → Director of Operations", "related": ["Data Analyst", "Product Manager", "Project Manager"]
    },
    {
        "title": "Product Manager", "category": "Business", "icon": "◆", "description": "Guide products from an important customer problem to a valuable shipped outcome.", "level": "Senior-level", "salary": "$110k – $175k", "skills": ["Product Strategy", "Roadmapping", "User Research"],
        "responsibilities": ["Set product vision and prioritize opportunities", "Coordinate decisions across design and engineering", "Use evidence to measure product outcomes"], "qualifications": "Experience shipping products and influencing cross-functional teams.", "entry": "Customer empathy, analytical thinking, and strong written communication.", "progression": "Group Product Manager → Director of Product → VP Product", "related": ["Business Analyst", "Product Designer", "Project Manager"]
    },
    {
        "title": "Project Manager", "category": "Business", "icon": "✓", "description": "Keep complex initiatives aligned, on schedule, and connected to business goals.", "level": "Mid-level", "salary": "$78k – $120k", "skills": ["Planning", "Agile", "Risk Management"],
        "responsibilities": ["Build plans, milestones, and delivery rhythms", "Surface risk and remove blockers", "Keep partners informed through clear updates"], "qualifications": "Project delivery experience and a practical approach to collaboration.", "entry": "Organization skills, project tools, and experience coordinating a team.", "progression": "Senior Project Manager → Program Manager → PMO Director", "related": ["Product Manager", "Business Analyst", "Manufacturing Engineer"]
    }
]

categories = ["Engineering", "Technology", "Design", "Business", "Finance", "Marketing", "Healthcare", "Data & AI"]


@app.route("/")
def home():
    return send_from_directory('.', 'index.html')


@app.get('/api/roles')
def role_search():
    query = request.args.get('q', '').strip().lower()
    category = request.args.get('category', '').strip().lower()
    filtered = []
    for role in roles:
        searchable = ' '.join([role['title'], role['category'], role['level'], role['description'], *role['skills']]).lower()
        if (not query or query in searchable) and (not category or role['category'].lower() == category):
            filtered.append(role)
    return jsonify({'count': len(filtered), 'roles': filtered})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
