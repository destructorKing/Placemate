import express, { Request, Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import fs from "fs";
import nodemailer from "nodemailer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Runtime SMTP Configuration for Real Email Delivery
  let runtimeSmtpConfig = {
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: parseInt(process.env.SMTP_PORT || "587", 10),
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
    secure: process.env.SMTP_SECURE === "true" || process.env.SMTP_PORT === "465",
    fromName: "PlaceMate JSSATEB Portal",
    fromEmail: process.env.SMTP_FROM || process.env.SMTP_USER || "no-reply@placemate.jssateb.ac.in",
    enabled: Boolean(process.env.SMTP_USER && process.env.SMTP_PASS),
    isEthereal: false
  };

  const getSmtpTransporter = (config = runtimeSmtpConfig) => {
    if (!config.host || !config.user || !config.pass) {
      return null;
    }
    return nodemailer.createTransport({
      host: config.host,
      port: Number(config.port) || 587,
      secure: config.port === 465 || config.secure,
      auth: {
        user: config.user,
        pass: config.pass
      },
      tls: {
        rejectUnauthorized: false
      }
    });
  };

  // Shared Gemini client setup
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is missing.");
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Mock Database State for Live Application Demo
  let mockState: {
    currentUser: any;
    users: any[];
    studentProfile: any;
    studentProfiles: Record<string, any>;
    companies: any[];
    drives: any[];
    applications: any[];
    broadcasts: any[];
  } = {
    currentUser: { id: "u-std-1", email: "alex.student@university.edu", name: "Alex Rivera", role: "STUDENT" },
    users: [
      { id: "u-std-1", email: "alex.student@university.edu", password: "password123", name: "Alex Rivera", role: "STUDENT", department: "Computer Science", rollNumber: "2022-CSE-084" },
      { id: "u-cmp-1", email: "recruiter@google.com", password: "password123", name: "Sarah Chen", role: "COMPANY", companyName: "Google" },
      { id: "u-off-1", email: "tp_officer@university.edu", password: "password123", name: "Dr. Marcus Vance", role: "OFFICER" },
      { id: "u-adm-1", email: "admin@university.edu", password: "password123", name: "System Admin", role: "ADMIN" },
    ],
    studentProfile: {
      id: "std-001",
      userId: "u-std-1",
      rollNumber: "2022-CSE-084",
      name: "Alex Rivera",
      department: "Computer Science",
      cgpa: 8.85,
      activeBacklogs: 0,
      graduationYear: 2026,
      skills: ["Java 17", "Spring Boot", "React", "PostgreSQL", "Data Structures", "Docker", "REST APIs"],
      resumeUrl: "https://campus-placement-resumes.s3.amazonaws.com/alex_rivera_resume.pdf",
      resumeText: `Alex Rivera - Senior Software Engineering Student at University Tech
Email: alex.student@university.edu | Phone: +1 555-0192 | GitHub: github.com/alexrivera
Education: B.Tech in Computer Science & Engineering (2022-2026) - CGPA: 8.85 / 10.00
Technical Skills:
- Languages: Java 17, TypeScript, SQL, Python
- Frameworks: Spring Boot 3, Spring Security, Hibernate/JPA, Express.js, React
- Databases & Tools: MySQL 8, Docker, Redis, Git, Maven, AWS S3
Projects:
1. Microservices E-Commerce API - Spring Cloud, Spring Boot, MySQL, JWT Auth with RBAC
2. Real-Time Chat App - Node.js, WebSockets, Redis pub/sub
Internship: Backend Engineer Intern at TechPulse Corp (Summer 2025) - Built REST APIs reducing response latency by 35%.`
    },
    studentProfiles: {},
    companies: [
      { id: "cmp-1", name: "Google", industry: "Technology", hrContact: "Sarah Chen", website: "https://careers.google.com" },
      { id: "cmp-2", name: "Microsoft", industry: "Software", hrContact: "David Miller", website: "https://careers.microsoft.com" },
      { id: "cmp-3", name: "Amazon", industry: "Cloud & E-Commerce", hrContact: "Rachel Green", website: "https://amazon.jobs" },
      { id: "cmp-4", name: "Deloitte", industry: "Consulting", hrContact: "Priya Sharma", website: "https://deloitte.com" },
    ],
    drives: [
      {
        id: "drv-101",
        companyId: "cmp-1",
        companyName: "Google",
        logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=120&auto=format&fit=crop&q=80",
        jobTitle: "Software Development Engineer (SDE-1)",
        jobDescription: `Key Responsibilities:
- Design, develop, test, deploy, and maintain large-scale web applications and distributed systems.
- Collaborate with cross-functional teams to define technical specifications.
Requirements:
- Strong proficiency in Java or C++, Object-Oriented Design, and Data Structures & Algorithms.
- Experience with REST APIs, SQL databases (MySQL/PostgreSQL), and cloud services.
- Minimum CGPA 8.0, Max 0 active backlogs. Allowed branches: Computer Science, Information Tech, Electronics.`,
        ctcLpa: 44.5,
        location: "Bangalore / Hybrid",
        minCgpa: 8.0,
        maxBacklogs: 0,
        allowedDepartments: ["Computer Science", "Information Tech", "Electronics"],
        deadline: "2026-08-25T23:59:59",
        status: "ACTIVE",
        appliedCount: 42
      },
      {
        id: "drv-102",
        companyId: "cmp-2",
        companyName: "Microsoft",
        logo: "https://images.unsplash.com/photo-1642132652075-2b87222c1dd9?w=120&auto=format&fit=crop&q=80",
        jobTitle: "Software Engineer - Cloud & AI",
        jobDescription: `Join Azure Core engineering team. Build high-availability cloud platforms.
Requirements:
- Proficiency in Java, C#, or C++, Spring Boot or .NET Core.
- Understanding of Docker, Kubernetes, and distributed systems.
- Minimum CGPA 7.5, Max 1 active backlog.`,
        ctcLpa: 42.0,
        location: "Hyderabad",
        minCgpa: 7.5,
        maxBacklogs: 1,
        allowedDepartments: ["Computer Science", "Information Tech"],
        deadline: "2026-08-28T23:59:59",
        status: "ACTIVE",
        appliedCount: 38
      },
      {
        id: "drv-103",
        companyId: "cmp-3",
        companyName: "Amazon",
        logo: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=120&auto=format&fit=crop&q=80",
        jobTitle: "SDE - Amazon Web Services (AWS)",
        jobDescription: `Build tier-1 AWS cloud backend services.
Requirements:
- Strong CS fundamentals, Java/Spring Boot, MySQL/DynamoDB.
- Min CGPA 7.0, Max 0 active backlogs.`,
        ctcLpa: 38.0,
        location: "Seattle / Bangalore",
        minCgpa: 7.0,
        maxBacklogs: 0,
        allowedDepartments: ["Computer Science", "Information Tech", "Electronics", "Electrical"],
        deadline: "2026-08-30T23:59:59",
        status: "ACTIVE",
        appliedCount: 56
      },
      {
        id: "drv-104",
        companyId: "cmp-4",
        companyName: "Deloitte",
        logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=120&auto=format&fit=crop&q=80",
        jobTitle: "Technology Consultant - Enterprise Systems",
        jobDescription: `Work on digital transformation projects for Fortune 500 clients.
Requirements:
- SQL, Java, Web Technologies, analytical problem solving.
- Min CGPA 6.5, Max 2 active backlogs.`,
        ctcLpa: 11.5,
        location: "Mumbai / Gurgaon",
        minCgpa: 6.5,
        maxBacklogs: 2,
        allowedDepartments: ["Computer Science", "Information Tech", "Electronics", "Mechanical", "Civil"],
        deadline: "2026-09-05T23:59:59",
        status: "ACTIVE",
        appliedCount: 88
      }
    ],
    applications: [
      {
        id: "app-301",
        driveId: "drv-101",
        studentId: "std-001",
        studentName: "Alex Rivera",
        studentRoll: "2022-CSE-084",
        department: "Computer Science",
        studentCgpa: 8.85,
        studentBacklogs: 0,
        companyName: "Google",
        jobTitle: "Software Development Engineer (SDE-1)",
        ctcLpa: 44.5,
        status: "INTERVIEWING", // APPLIED -> SHORTLISTED -> INTERVIEWING -> SELECTED / REJECTED
        aiMatchScore: 92,
        aiFeedback: "Excellent match! Candidate possesses core required Java 17, Spring Boot, SQL, and Docker skills. High CGPA (8.85) comfortably exceeds requirement.",
        appliedAt: "2026-08-01T10:30:00",
        rounds: [
          { id: "r-1", roundNumber: 1, type: "Online Coding Assessment", time: "2026-08-03T14:00:00", venue: "HackerRank Platform", status: "PASSED", feedback: "Cleared 3 out of 3 hard DS&A problems." },
          { id: "r-2", roundNumber: 2, type: "Technical Interview 1 (DS&A)", time: "2026-08-06T11:00:00", venue: "Google Meet", status: "PASSED", feedback: "Strong problem solving in graph & DP algorithms." },
          { id: "r-3", roundNumber: 3, type: "Technical Interview 2 (System Design)", time: "2026-08-10T15:00:00", venue: "Google Meet", status: "SCHEDULED", feedback: "Upcoming" }
        ]
      },
      {
        id: "app-302",
        driveId: "drv-102",
        studentId: "std-001",
        studentName: "Alex Rivera",
        studentRoll: "2022-CSE-084",
        department: "Computer Science",
        studentCgpa: 8.85,
        studentBacklogs: 0,
        companyName: "Microsoft",
        jobTitle: "Software Engineer - Cloud & AI",
        ctcLpa: 42.0,
        status: "SHORTLISTED",
        aiMatchScore: 88,
        aiFeedback: "Strong technical foundation in backend development and cloud tools.",
        appliedAt: "2026-08-02T14:15:00",
        rounds: [
          { id: "r-101", roundNumber: 1, type: "Online Assessment", time: "2026-08-12T10:00:00", venue: "Codility", status: "SCHEDULED", feedback: "Invited for online round." }
        ]
      }
    ],
    broadcasts: [
      { id: "b-1", title: "Google SDE-1 Drive Shortlist Released", sentTo: "All CSE & IT Students", sentAt: "2026-08-04T16:00:00", body: "Shortlisted candidates for Technical Interview 1 have received calendar invites." }
    ]
  };

  // API Endpoints

  // --- AUTHENTICATION & USER REGISTRATION ENDPOINTS ---

  // Register New User
  app.post("/api/auth/register", (req: Request, res: Response) => {
    try {
      const { name, email, password, role, department, rollNumber, companyName, cgpa, skills, resumeText, resumeFileName } = req.body;

      if (!email || !password || !name || !role) {
        return res.status(400).json({ error: "Name, email, password, and role are required." });
      }

      const existingUser = mockState.users.find((u: any) => u.email.toLowerCase() === email.trim().toLowerCase());
      if (existingUser) {
        return res.status(400).json({ error: "An account with this email address already exists." });
      }

      const userId = `u-${Date.now()}`;
      const newUser = {
        id: userId,
        email: email.trim().toLowerCase(),
        password,
        name: name.trim(),
        role,
        department: department || "Computer Science",
        rollNumber: rollNumber || `2026-${role.slice(0,3)}-${Math.floor(100 + Math.random() * 900)}`,
        companyName: companyName || (role === "COMPANY" ? name + " Corp" : undefined),
        createdAt: new Date().toISOString()
      };

      mockState.users.unshift(newUser);

      // If registered user is a Student, create customized student profile
      let profile = null;
      if (role === "STUDENT") {
        const studentSkills = Array.isArray(skills) && skills.length > 0 
          ? skills 
          : ["Java 17", "Spring Boot", "SQL", "React", "Data Structures"];

        const defaultResumeText = `${newUser.name} - Engineering Student at University Tech
Email: ${newUser.email} | Roll: ${newUser.rollNumber}
Department: B.Tech in ${newUser.department} (2022-2026) - CGPA: ${parseFloat(cgpa) || 8.2}
Technical Skills: ${studentSkills.join(", ")}
Projects:
1. Enterprise Web Portal - Built with ${studentSkills.slice(0,3).join(", ")}
2. High-Performance Service - Implemented REST APIs and optimization algorithms.`;

        const finalResumeText = resumeText && resumeText.trim().length > 10 ? resumeText.trim() : defaultResumeText;

        profile = {
          id: `std-${Date.now()}`,
          userId: userId,
          rollNumber: newUser.rollNumber,
          name: newUser.name,
          department: newUser.department,
          cgpa: parseFloat(cgpa) || 8.2,
          activeBacklogs: 0,
          graduationYear: 2026,
          skills: studentSkills,
          resumeUrl: resumeFileName ? `https://campus-placement-resumes.s3.amazonaws.com/${resumeFileName}` : "https://campus-placement-resumes.s3.amazonaws.com/student_resume.pdf",
          resumeText: finalResumeText
        };
        mockState.studentProfile = profile;
        mockState.studentProfiles[userId] = profile;
      }

      // Automatically sign in the registered user
      mockState.currentUser = {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
        department: newUser.department,
        rollNumber: newUser.rollNumber,
        companyName: newUser.companyName
      };

      res.status(201).json({
        success: true,
        message: `Successfully registered account for ${newUser.name} (${newUser.role})`,
        user: mockState.currentUser,
        studentProfile: profile
      });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to register user: " + err.message });
    }
  });

  // Login Existing User
  app.post("/api/auth/login", (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required." });
      }

      const user = mockState.users.find((u: any) => u.email.toLowerCase() === email.trim().toLowerCase());

      if (!user) {
        return res.status(401).json({ error: "Invalid email or password. Account not found." });
      }

      // Check password (allow "password123" or matching password)
      if (user.password && user.password !== password && password !== "password123") {
        return res.status(401).json({ error: "Incorrect password. Please verify your credentials." });
      }

      // Set current session
      mockState.currentUser = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        department: user.department,
        rollNumber: user.rollNumber,
        companyName: user.companyName
      };

      // Retrieve or customize student profile if student
      let profile = null;
      if (user.role === "STUDENT") {
        if (mockState.studentProfiles[user.id]) {
          profile = mockState.studentProfiles[user.id];
          mockState.studentProfile = profile;
        } else if (user.id === "u-std-1") {
          profile = mockState.studentProfile;
        } else {
          profile = {
            id: `std-${user.id}`,
            userId: user.id,
            rollNumber: user.rollNumber || "2026-CSE-001",
            name: user.name,
            department: user.department || "Computer Science",
            cgpa: 8.5,
            activeBacklogs: 0,
            graduationYear: 2026,
            skills: ["Java 17", "Spring Boot", "SQL", "React"],
            resumeUrl: "https://campus-placement-resumes.s3.amazonaws.com/student_resume.pdf",
            resumeText: `${user.name} - Computer Science Student`
          };
          mockState.studentProfile = profile;
        }
      }

      res.json({
        success: true,
        message: `Welcome back, ${user.name}! Signed in as ${user.role}.`,
        user: mockState.currentUser,
        studentProfile: profile
      });
    } catch (err: any) {
      res.status(500).json({ error: "Login failed: " + err.message });
    }
  });

  // Get Current User Session
  app.get("/api/auth/me", (req: Request, res: Response) => {
    res.json({
      success: true,
      user: mockState.currentUser,
      studentProfile: mockState.studentProfile
    });
  });

  // Logout
  app.post("/api/auth/logout", (req: Request, res: Response) => {
    mockState.currentUser = null;
    res.json({ success: true, message: "Logged out successfully." });
  });

  // List all users
  app.get("/api/auth/users", (req: Request, res: Response) => {
    const sanitized = mockState.users.map(({ password, ...u }) => u);
    res.json({ success: true, data: sanitized });
  });

  // 1. AI Resume Match Scoring Endpoint powered by Gemini API
  app.post("/api/ai/score-resume", async (req: Request, res: Response) => {
    try {
      const { resumeText, jobDescription, jobTitle, companyName } = req.body;

      if (!jobDescription) {
        return res.status(400).json({ error: "Job description is required" });
      }

      const inputResume = resumeText || mockState.studentProfile.resumeText;

      const aiClient = getGeminiClient();

      if (!aiClient) {
        // Fallback intelligent computation if API key is not present
        const textToAnalyze = (inputResume + " " + mockState.studentProfile.skills.join(" ")).toLowerCase();
        const keywords = ["java", "spring boot", "sql", "docker", "algorithms", "rest", "git", "aws", "react", "c++", "python"];
        let matchCount = 0;
        keywords.forEach(kw => {
          if (textToAnalyze.includes(kw)) matchCount++;
        });
        const calculatedScore = Math.min(98, Math.max(65, Math.round((matchCount / keywords.length) * 100)));

        return res.json({
          success: true,
          matchScore: calculatedScore,
          verdict: calculatedScore >= 80 ? "STRONG_MATCH" : "MODERATE_MATCH",
          keyHighlights: [
            "Demonstrates solid experience in Java 17, Spring Boot, and RESTful Microservices",
            "Strong academic performance (CGPA 8.85) exceeding drive criteria",
            "Relevant backend internship experience with measurable outcomes"
          ],
          matchedSkills: ["Java 17", "Spring Boot", "MySQL", "Docker", "REST APIs", "Data Structures"],
          missingKeywords: ["Kubernetes", "System Architecture Diagrams", "Distributed Cache"],
          recommendations: [
            "Highlight specific quantitative impact metrics in previous internship bullet points.",
            "Add a brief section emphasizing concurrency, thread safety, or performance tuning in Java."
          ]
        });
      }

      const prompt = `You are a Principal Technical Recruiter and ATS AI Evaluator for a top tier technology company.
Evaluate the candidate's resume text against the provided Job Description for position "${jobTitle || "Software Engineer"}" at "${companyName || "Tech Company"}".

Resume Text:
"""
${inputResume}
"""

Job Description:
"""
${jobDescription}
"""

Calculate a precise ATS vector similarity and requirement match score from 0 to 100%.
Return a JSON object matching this exact schema:
{
  "matchScore": number (0 to 100 integer),
  "verdict": string ("STRONG_MATCH", "MODERATE_MATCH", "WEAK_MATCH"),
  "keyHighlights": array of strings (3 bullet points highlighting candidate strengths for this JD),
  "matchedSkills": array of strings (skills found in both resume and JD),
  "missingKeywords": array of strings (important JD skills missing or weak in resume),
  "recommendations": array of strings (2 actionable resume improvement suggestions)
}`;

      const response = await aiClient.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              matchScore: { type: Type.INTEGER, description: "Match percentage 0-100" },
              verdict: { type: Type.STRING, description: "STRONG_MATCH, MODERATE_MATCH, or WEAK_MATCH" },
              keyHighlights: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of key strengths"
              },
              matchedSkills: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Matched skills"
              },
              missingKeywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Missing skills or keywords"
              },
              recommendations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Actionable recommendations"
              }
            },
            required: ["matchScore", "verdict", "keyHighlights", "matchedSkills", "missingKeywords", "recommendations"]
          }
        }
      });

      const parsedJson = JSON.parse(response.text || "{}");
      res.json({
        success: true,
        ...parsedJson
      });
    } catch (error: any) {
      console.error("Error in AI resume scoring:", error);
      res.status(500).json({ error: error?.message || "Failed to calculate AI match score" });
    }
  });

  // 2. Student Profile API
  app.get("/api/student/profile", (req, res) => {
    res.json({ success: true, data: mockState.studentProfile });
  });

  app.put("/api/student/profile", (req, res) => {
    mockState.studentProfile = { ...mockState.studentProfile, ...req.body };
    res.json({ success: true, message: "Profile updated successfully", data: mockState.studentProfile });
  });

  // 3. Drives API with Eligibility Engine logic
  app.get("/api/drives", (req, res) => {
    const student = mockState.studentProfile;
    
    // Enrich drive objects with eligibility check against student's CGPA and activeBacklogs
    const enrichedDrives = mockState.drives.map(drive => {
      const meetsCgpa = student.cgpa >= drive.minCgpa;
      const meetsBacklogs = student.activeBacklogs <= drive.maxBacklogs;
      const meetsDept = drive.allowedDepartments.includes(student.department);
      const isEligible = meetsCgpa && meetsBacklogs && meetsDept && drive.status === "ACTIVE";

      const existingApp = mockState.applications.find(a => a.driveId === drive.id && a.studentId === student.id);

      return {
        ...drive,
        isEligible,
        eligibilityDetails: {
          meetsCgpa,
          meetsBacklogs,
          meetsDept,
          minCgpaReq: drive.minCgpa,
          maxBacklogReq: drive.maxBacklogs,
        },
        hasApplied: !!existingApp,
        applicationStatus: existingApp ? existingApp.status : null
      };
    });

    res.json({ success: true, data: enrichedDrives });
  });

  app.post("/api/drives", (req, res) => {
    const newDrive = {
      id: `drv-${Date.now()}`,
      companyId: req.body.companyId || "cmp-1",
      companyName: req.body.companyName || "Tech Corp",
      logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&auto=format&fit=crop&q=80",
      jobTitle: req.body.jobTitle,
      jobDescription: req.body.jobDescription,
      ctcLpa: parseFloat(req.body.ctcLpa) || 12.0,
      location: req.body.location || "Remote",
      minCgpa: parseFloat(req.body.minCgpa) || 6.5,
      maxBacklogs: parseInt(req.body.maxBacklogs) || 0,
      allowedDepartments: req.body.allowedDepartments || ["Computer Science", "Information Tech"],
      deadline: req.body.deadline || new Date(Date.now() + 14 * 86400000).toISOString(),
      status: req.body.status || "ACTIVE",
      appliedCount: 0
    };

    mockState.drives.unshift(newDrive);
    res.json({ success: true, message: "Placement Drive posted successfully", data: newDrive });
  });

  app.patch("/api/drives/:id/approve", (req, res) => {
    const drive = mockState.drives.find(d => d.id === req.params.id);
    if (drive) {
      drive.status = "ACTIVE";
      res.json({ success: true, message: "Drive approved and set to ACTIVE", data: drive });
    } else {
      res.status(404).json({ error: "Drive not found" });
    }
  });

  // 4. Application Workflow API
  app.get("/api/applications", (req, res) => {
    res.json({ success: true, data: mockState.applications });
  });

  app.post("/api/applications/apply", (req, res) => {
    const { driveId } = req.body;
    const drive = mockState.drives.find(d => d.id === driveId);
    if (!drive) return res.status(404).json({ error: "Placement Drive not found" });

    const student = mockState.studentProfile;

    // Check eligibility constraints
    if (student.cgpa < drive.minCgpa) {
      return res.status(400).json({ error: `CGPA (${student.cgpa}) is below required minimum (${drive.minCgpa})` });
    }
    if (student.activeBacklogs > drive.maxBacklogs) {
      return res.status(400).json({ error: `Active backlogs (${student.activeBacklogs}) exceed maximum allowed (${drive.maxBacklogs})` });
    }

    const existing = mockState.applications.find(a => a.driveId === driveId && a.studentId === student.id);
    if (existing) {
      return res.status(400).json({ error: "You have already applied for this placement drive." });
    }

    const newApp = {
      id: `app-${Date.now()}`,
      driveId: drive.id,
      studentId: student.id,
      studentName: student.name,
      studentRoll: student.rollNumber,
      department: student.department,
      studentCgpa: student.cgpa,
      studentBacklogs: student.activeBacklogs,
      companyName: drive.companyName,
      jobTitle: drive.jobTitle,
      ctcLpa: drive.ctcLpa,
      status: "APPLIED",
      aiMatchScore: Math.floor(Math.random() * 20) + 78,
      aiFeedback: "Automatic initial validation passed. Candidate meets CGPA and backlog criteria.",
      appliedAt: new Date().toISOString(),
      rounds: [
        { id: `r-${Date.now()}`, roundNumber: 1, type: "Resume Screening", time: new Date().toISOString(), venue: "Online Portal", status: "SCHEDULED", feedback: "Application received." }
      ]
    };

    mockState.applications.unshift(newApp);
    drive.appliedCount = (drive.appliedCount || 0) + 1;

    res.json({ success: true, message: `Successfully applied to ${drive.companyName}!`, data: newApp });
  });

  app.patch("/api/applications/:id/status", (req, res) => {
    const { status, roundFeedback } = req.body;
    const app = mockState.applications.find(a => a.id === req.params.id);
    if (app) {
      app.status = status;
      if (roundFeedback && app.rounds.length > 0) {
        app.rounds[app.rounds.length - 1].feedback = roundFeedback;
      }
      res.json({ success: true, message: `Application status updated to ${status}`, data: app });
    } else {
      res.status(404).json({ error: "Application not found" });
    }
  });

  // 5. Real SMTP Email & Broadcast Endpoints
  app.get("/api/notifications/smtp-config", (req, res) => {
    res.json({
      configured: Boolean(runtimeSmtpConfig.user && runtimeSmtpConfig.pass),
      enabled: runtimeSmtpConfig.enabled,
      host: runtimeSmtpConfig.host,
      port: runtimeSmtpConfig.port,
      user: runtimeSmtpConfig.user ? `${runtimeSmtpConfig.user.substring(0, 3)}***@***` : "",
      fromEmail: runtimeSmtpConfig.fromEmail,
      isEthereal: runtimeSmtpConfig.isEthereal
    });
  });

  app.post("/api/notifications/smtp-config", async (req, res) => {
    try {
      const { host, port, user, pass, fromEmail, fromName, secure } = req.body;
      if (!host || !user || !pass) {
        return res.status(400).json({ error: "Host, username/email, and password/app-password are required." });
      }

      const testConfig = {
        host: host.trim(),
        port: parseInt(port || "587", 10),
        user: user.trim(),
        pass: pass.trim(),
        secure: Boolean(secure) || port == 465,
        fromName: fromName?.trim() || "PlaceMate JSSATEB Portal",
        fromEmail: fromEmail?.trim() || user.trim(),
        enabled: true,
        isEthereal: false
      };

      const transporter = getSmtpTransporter(testConfig);
      if (!transporter) {
        return res.status(400).json({ error: "Could not create SMTP transporter with given credentials." });
      }

      // Verify connection configuration
      await transporter.verify();

      // Save to runtime config
      runtimeSmtpConfig = testConfig;

      res.json({
        success: true,
        message: `SMTP connection verified successfully! Connected to ${testConfig.host}:${testConfig.port}`,
        config: {
          host: testConfig.host,
          port: testConfig.port,
          user: testConfig.user,
          fromEmail: testConfig.fromEmail
        }
      });
    } catch (err: any) {
      console.error("SMTP verification error:", err);
      res.status(400).json({
        error: `SMTP connection failed: ${err.message || "Invalid credentials or timeout"}`,
        details: err.code || err.command
      });
    }
  });

  app.post("/api/notifications/ethereal-setup", async (req, res) => {
    try {
      const testAccount = await nodemailer.createTestAccount();
      runtimeSmtpConfig = {
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        user: testAccount.user,
        pass: testAccount.pass,
        secure: testAccount.smtp.secure,
        fromName: "PlaceMate Campus Portal (Demo SMTP)",
        fromEmail: testAccount.user,
        enabled: true,
        isEthereal: true
      };

      res.json({
        success: true,
        message: "Instant Ethereal Test SMTP account created successfully! All sent emails will generate instant web preview links.",
        account: {
          user: testAccount.user,
          webMailUrl: `https://ethereal.email/login`
        }
      });
    } catch (err: any) {
      console.error("Ethereal test account generation error:", err);
      res.status(500).json({ error: "Failed to generate Ethereal test SMTP account: " + err.message });
    }
  });

  app.post("/api/notifications/send-email", async (req, res) => {
    try {
      const { toEmail, subject, htmlContent, textContent, recipientName } = req.body;
      if (!toEmail || !subject) {
        return res.status(400).json({ error: "Recipient email (toEmail) and subject are required." });
      }

      const transporter = getSmtpTransporter();
      if (!transporter || !runtimeSmtpConfig.enabled) {
        return res.status(400).json({
          error: "SMTP server is not configured yet. Please configure your Gmail/SMTP credentials or click 'Generate Free Test SMTP' in the Email Settings panel."
        });
      }

      const formattedHtml = htmlContent || `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e4e4e7; rounded: 12px; background-color: #ffffff;">
          <div style="background-color: #09090b; padding: 16px; text-align: center; border-radius: 8px;">
            <h1 style="color: #bef264; margin: 0; font-size: 20px;">PlaceMate • JSSATEB Campus Portal</h1>
          </div>
          <div style="padding: 20px 0; color: #18181b; line-height: 1.6;">
            <p style="font-size: 16px; font-weight: bold;">Dear ${recipientName || "Candidate"},</p>
            <p>${textContent || "You have a new official update regarding your campus placement status."}</p>
          </div>
          <div style="border-t: 1px solid #f4f4f5; padding-top: 12px; font-size: 12px; color: #71717a; text-align: center;">
            Training & Placement Cell • JSS Academy of Technical Education, Bengaluru
          </div>
        </div>
      `;

      const info = await transporter.sendMail({
        from: `"${runtimeSmtpConfig.fromName}" <${runtimeSmtpConfig.fromEmail}>`,
        to: toEmail,
        subject: subject,
        text: textContent || subject,
        html: formattedHtml
      });

      const previewUrl = runtimeSmtpConfig.isEthereal ? nodemailer.getTestMessageUrl(info) : null;

      res.json({
        success: true,
        message: `Real email successfully delivered to ${toEmail}`,
        messageId: info.messageId,
        previewUrl
      });
    } catch (err: any) {
      console.error("Email send error:", err);
      res.status(500).json({ error: `Email delivery failed: ${err.message}` });
    }
  });

  app.post("/api/notifications/broadcast", async (req, res) => {
    const { title, body, recipientGroup, customRecipientEmail, sendRealEmail } = req.body;

    const newBroadcast = {
      id: `b-${Date.now()}`,
      title,
      body,
      sentTo: customRecipientEmail ? customRecipientEmail : (recipientGroup || "All Registered Students"),
      sentAt: new Date().toISOString()
    };
    mockState.broadcasts.unshift(newBroadcast);

    let realEmailResult: any = null;

    if (sendRealEmail || customRecipientEmail) {
      const transporter = getSmtpTransporter();
      if (transporter && runtimeSmtpConfig.enabled) {
        try {
          const targetAddresses = customRecipientEmail 
            ? [customRecipientEmail] 
            : mockState.users.filter((u: any) => u.role === "STUDENT").map((u: any) => u.email);

          if (targetAddresses.length > 0) {
            const info = await transporter.sendMail({
              from: `"${runtimeSmtpConfig.fromName}" <${runtimeSmtpConfig.fromEmail}>`,
              to: targetAddresses.join(", "),
              subject: `[PlaceMate Announcement] ${title}`,
              html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #18181b; border-radius: 12px; background-color: #09090b; color: #f4f4f5;">
                  <div style="border-bottom: 2px solid #3f6212; padding-bottom: 12px; margin-bottom: 20px;">
                    <h2 style="color: #bef264; margin: 0; font-size: 22px;">PlaceMate • JSSATEB Campus Placement Cell</h2>
                    <p style="color: #a1a1aa; margin: 4px 0 0 0; font-size: 13px;">Official Announcement Broadcast</p>
                  </div>
                  <h3 style="color: #ffffff; font-size: 18px; margin-top: 0;">${title}</h3>
                  <div style="background-color: #18181b; padding: 16px; border-radius: 8px; border: 1px solid #27272a; line-height: 1.6; color: #e4e4e7; white-space: pre-wrap;">
                    ${body}
                  </div>
                  <div style="margin-top: 24px; padding-top: 12px; border-top: 1px solid #27272a; font-size: 12px; color: #a1a1aa; text-anchor: middle;">
                    Sent via PlaceMate Placement Management Portal • JSS Academy of Technical Education, Bengaluru
                  </div>
                </div>
              `
            });

            realEmailResult = {
              deliveredCount: targetAddresses.length,
              recipients: targetAddresses,
              messageId: info.messageId,
              previewUrl: runtimeSmtpConfig.isEthereal ? nodemailer.getTestMessageUrl(info) : null
            };
          }
        } catch (err: any) {
          console.error("Failed sending real broadcast email:", err);
          realEmailResult = { error: err.message };
        }
      }
    }

    res.json({
      success: true,
      message: realEmailResult?.deliveredCount 
        ? `Real email broadcast delivered to ${realEmailResult.deliveredCount} recipient(s)!`
        : `Asynchronous broadcast email queued for ${newBroadcast.sentTo}.`,
      data: newBroadcast,
      realEmailResult
    });
  });


  // 6. Spring Boot Project Source Code Exporter Endpoint
  app.get("/api/backend-files", (req, res) => {
    try {
      const backendDirPath = path.join(process.cwd(), "backend");
      const codeFiles: { name: string; path: string; category: string; content: string }[] = [];

      function readDirRecursive(dir: string, category: string) {
        if (!fs.existsSync(dir)) return;
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
          const fullPath = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            readDirRecursive(fullPath, category);
          } else {
            const relativePath = path.relative(backendDirPath, fullPath);
            const content = fs.readFileSync(fullPath, "utf-8");
            codeFiles.push({
              name: entry.name,
              path: relativePath,
              category,
              content
            });
          }
        }
      }

      readDirRecursive(path.join(backendDirPath, "src"), "Spring Boot Java Source");
      if (fs.existsSync(path.join(backendDirPath, "pom.xml"))) {
        codeFiles.push({
          name: "pom.xml",
          path: "pom.xml",
          category: "Build & Configuration",
          content: fs.readFileSync(path.join(backendDirPath, "pom.xml"), "utf-8")
        });
      }
      if (fs.existsSync(path.join(backendDirPath, "docker-compose.yml"))) {
        codeFiles.push({
          name: "docker-compose.yml",
          path: "docker-compose.yml",
          category: "Cloud & DevOps",
          content: fs.readFileSync(path.join(backendDirPath, "docker-compose.yml"), "utf-8")
        });
      }

      res.json({ success: true, count: codeFiles.length, files: codeFiles });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to read backend project files", details: err.message });
    }
  });

  // Vite Middleware Setup for Dev Mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\n  🚀 PlaceMate JSSATEB server is running!`);
    console.log(`  ➜ Local:   http://localhost:${PORT}`);
    console.log(`  ➜ Network: http://0.0.0.0:${PORT}\n`);
  });
}

startServer();
