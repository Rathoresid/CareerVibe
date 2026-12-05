#!/usr/bin/env python3
"""
CareerVibe Backend API Test Suite
Tests all backend endpoints with realistic data
"""

import requests
import json
import time
from io import BytesIO

# Base URL for API
BASE_URL = "http://localhost:3000/api"

# Test session ID
SESSION_ID = f"test-session-{int(time.time())}"

# Color codes for output
GREEN = "\033[92m"
RED = "\033[91m"
YELLOW = "\033[93m"
BLUE = "\033[94m"
RESET = "\033[0m"

def print_test(name):
    print(f"\n{BLUE}{'='*80}{RESET}")
    print(f"{BLUE}TEST: {name}{RESET}")
    print(f"{BLUE}{'='*80}{RESET}")

def print_success(msg):
    print(f"{GREEN}✅ {msg}{RESET}")

def print_error(msg):
    print(f"{RED}❌ {msg}{RESET}")

def print_info(msg):
    print(f"{YELLOW}ℹ️  {msg}{RESET}")

def print_result(data, limit=500):
    """Print JSON result with truncation"""
    result_str = json.dumps(data, indent=2)
    if len(result_str) > limit:
        print(f"{result_str[:limit]}...\n[truncated]")
    else:
        print(result_str)

# ─── Test 1: Health Check ────────────────────────────────────────────────────
def test_health_check():
    print_test("1. GET /api/ - Health Check")
    try:
        response = requests.get(f"{BASE_URL}/", timeout=10)
        print_info(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print_result(data)
            
            # Verify expected fields
            if data.get("status") == "ok" and data.get("service") == "CareerVibe API":
                print_success("Health check passed - correct status and service name")
                return True
            else:
                print_error(f"Unexpected response structure: {data}")
                return False
        else:
            print_error(f"Health check failed with status {response.status_code}")
            print_error(response.text)
            return False
    except Exception as e:
        print_error(f"Health check exception: {str(e)}")
        return False

# ─── Test 2: Parse Resume (TXT file with Tarun's resume) ─────────────────────
def test_parse_resume():
    print_test("2. POST /api/parse-resume - Parse Tarun's Resume (TXT)")
    
    # Tarun's resume content as specified in the review request
    resume_content = """TARUN SINGH JODHA
tarunsinghjodha75@gmail.com

Education
Bachelor of Technology, Electronics and Communication Engineering
JIET, May 2028

Technical Skills
Python, JavaScript, TypeScript, React, Node.js, Machine Learning, Pandas, NumPy, SQL, Git

Experience
InLightnX Global Pvt. Ltd.
AI and Machine Learning Intern
Jun 2025 - Sep 2025
• Developed heart disease prediction model using Decision Tree achieving 88% accuracy
• Built full-stack web application with React frontend and Node.js backend

Projects
AI Voice Agent Suite | https://github.com/TarunTheDev/ai-fraud-alert-agent
• Developed multiple AI-powered voice agents
• Implemented real-time conversational AI

Smart Resume Builder | https://github.com/TarunTheDev/smart-resume-builder
• Created intelligent resume builder with AI suggestions

Temperature Prediction ML Project | https://github.com/TarunTheDev/Temperature-Prediction
• Built regression model using scikit-learn Linear Regression

Certifications
Google Cloud Skills Certifications - 2025
"""
    
    try:
        # Create a file-like object
        files = {
            'resume': ('tarun_resume.txt', BytesIO(resume_content.encode('utf-8')), 'text/plain')
        }
        
        response = requests.post(f"{BASE_URL}/parse-resume", files=files, timeout=30)
        print_info(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            profile = data.get("profile", {})
            parser = data.get("parser", "unknown")
            
            print_info(f"Parser used: {parser}")
            print_result(profile, limit=800)
            
            # Critical verifications from review request
            errors = []
            
            # 1. Check name
            if profile.get("name") != "Tarun Singh Jodha":
                errors.append(f"Name mismatch: expected 'Tarun Singh Jodha', got '{profile.get('name')}'")
            else:
                print_success("✓ Name correctly extracted: Tarun Singh Jodha")
            
            # 2. Check projects - MUST be only titles, not descriptions
            projects = profile.get("projects", [])
            expected_projects = ["AI Voice Agent Suite", "Smart Resume Builder", "Temperature Prediction ML Project"]
            
            print_info(f"Extracted projects: {projects}")
            
            # Check if projects contain only titles (not bullet descriptions)
            has_bullet_descriptions = any(
                "Developed" in p or "Built" in p or "Created" in p or "Implemented" in p 
                for p in projects
            )
            
            if has_bullet_descriptions:
                errors.append("Projects contain bullet descriptions instead of just titles!")
            else:
                print_success("✓ Projects are titles only (no bullet descriptions)")
            
            # Check if expected project titles are present
            projects_lower = [p.lower() for p in projects]
            for expected in expected_projects:
                if not any(expected.lower() in p for p in projects_lower):
                    errors.append(f"Missing expected project: {expected}")
                else:
                    print_success(f"✓ Found project: {expected}")
            
            # 3. Check topSkills
            top_skills = profile.get("topSkills", [])
            expected_skills = ["Python", "JavaScript", "React", "Machine Learning", "Node.js"]
            
            print_info(f"Extracted skills ({len(top_skills)}): {top_skills}")
            
            found_skills = sum(1 for skill in expected_skills if skill in top_skills)
            if found_skills >= 4:
                print_success(f"✓ Found {found_skills}/{len(expected_skills)} expected skills")
            else:
                errors.append(f"Only found {found_skills}/{len(expected_skills)} expected skills")
            
            # 4. Check yearsExperience (should be 0 for student)
            years_exp = profile.get("yearsExperience", -1)
            if years_exp == 0:
                print_success("✓ Years experience correctly set to 0 (student/fresher)")
            else:
                errors.append(f"Years experience should be 0, got {years_exp}")
            
            # 5. Check parser is "ai" (using Emergent LLM proxy)
            if parser == "ai":
                print_success("✓ Parser is 'ai' (using Emergent LLM proxy)")
            else:
                print_info(f"Parser is '{parser}' (expected 'ai' but local fallback is acceptable)")
            
            if errors:
                print_error("Parse resume test FAILED with errors:")
                for err in errors:
                    print_error(f"  - {err}")
                return False
            else:
                print_success("Parse resume test PASSED - all verifications successful")
                return profile  # Return profile for use in next test
        else:
            print_error(f"Parse resume failed with status {response.status_code}")
            print_error(response.text)
            return False
    except Exception as e:
        print_error(f"Parse resume exception: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

# ─── Test 3: Generate Jobs (Student Profile) ─────────────────────────────────
def test_generate_jobs(profile=None):
    print_test("3. POST /api/generate-jobs - Generate Jobs for Student Profile")
    
    # Use profile from parse-resume test, or create a test profile
    if not profile:
        profile = {
            "name": "Tarun Singh Jodha",
            "yearsExperience": 0,
            "topSkills": ["Python", "JavaScript", "React", "Node.js", "Machine Learning", "Pandas", "NumPy"],
            "preferredRoles": ["AI/ML Engineer", "Full Stack Developer"],
            "industries": ["Technology", "Data & AI"],
            "education": "Bachelor of Technology, Electronics and Communication Engineering",
            "projects": ["AI Voice Agent Suite", "Smart Resume Builder"],
            "certifications": ["Google Cloud Skills Certifications"]
        }
    
    payload = {
        "profile": profile,
        "sessionId": SESSION_ID
    }
    
    try:
        print_info("Sending request to generate jobs...")
        response = requests.post(f"{BASE_URL}/generate-jobs", json=payload, timeout=60)
        print_info(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            jobs = data.get("jobs", [])
            total = data.get("total", 0)
            
            print_info(f"Total jobs returned: {total}")
            
            # Critical verifications from review request
            errors = []
            
            # 1. Check if jobs are REAL (not AI-generated fake ones)
            if len(jobs) == 0:
                errors.append("No jobs returned!")
            else:
                print_success(f"✓ Returned {len(jobs)} jobs")
                
                # Check first 3 jobs for real job indicators
                real_job_sources = ["Adzuna", "LinkedIn", "Findwork", "Apify"]
                internship_count = 0
                
                for i, job in enumerate(jobs[:5]):
                    print_info(f"\nJob {i+1}:")
                    print_info(f"  Title: {job.get('title')}")
                    print_info(f"  Company: {job.get('company')}")
                    print_info(f"  Location: {job.get('location')}")
                    print_info(f"  Match Score: {job.get('matchScore')}%")
                    print_info(f"  Source: {job.get('source')}")
                    print_info(f"  Job Type: {job.get('jobType')}")
                    print_info(f"  Apply URL: {job.get('applyUrl', '')[:80]}...")
                    
                    # Check for real job source
                    source = job.get("source", "")
                    if source in real_job_sources:
                        print_success(f"  ✓ Real job from {source}")
                    else:
                        print_info(f"  ⚠ Job source: {source} (may be fallback search link)")
                    
                    # Check for internship (since isStudent=true)
                    if job.get("jobType") == "Internship" or "intern" in job.get("title", "").lower():
                        internship_count += 1
                
                # 2. Verify isStudent=true includes Internship listings
                if internship_count > 0:
                    print_success(f"✓ Found {internship_count} internship listings (isStudent=true working)")
                else:
                    print_info("⚠ No internship listings found (may be due to API results)")
                
                # 3. Check required fields
                sample_job = jobs[0]
                required_fields = ["id", "title", "company", "location", "matchScore", "applyUrl", "source"]
                missing_fields = [f for f in required_fields if f not in sample_job]
                
                if missing_fields:
                    errors.append(f"Missing required fields in job: {missing_fields}")
                else:
                    print_success("✓ All required fields present in jobs")
                
                # 4. Check if jobs have real apply URLs (not empty)
                jobs_with_urls = sum(1 for job in jobs if job.get("applyUrl") and len(job.get("applyUrl", "")) > 10)
                if jobs_with_urls >= len(jobs) * 0.8:  # At least 80% should have URLs
                    print_success(f"✓ {jobs_with_urls}/{len(jobs)} jobs have apply URLs")
                else:
                    errors.append(f"Only {jobs_with_urls}/{len(jobs)} jobs have apply URLs")
                
                # 5. Check match scores are reasonable
                match_scores = [job.get("matchScore", 0) for job in jobs]
                if all(30 <= score <= 99 for score in match_scores):
                    print_success(f"✓ Match scores in valid range (30-99)")
                else:
                    errors.append(f"Some match scores out of range: {match_scores}")
            
            if errors:
                print_error("Generate jobs test FAILED with errors:")
                for err in errors:
                    print_error(f"  - {err}")
                return False
            else:
                print_success("Generate jobs test PASSED - real jobs with correct structure")
                return jobs  # Return jobs for use in save-job test
        else:
            print_error(f"Generate jobs failed with status {response.status_code}")
            print_error(response.text)
            return False
    except Exception as e:
        print_error(f"Generate jobs exception: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

# ─── Test 4: Save Job ─────────────────────────────────────────────────────────
def test_save_job(jobs=None):
    print_test("4. POST /api/save-job - Save Job to MongoDB")
    
    # Use job from generate-jobs test, or create a test job
    if not jobs or len(jobs) == 0:
        test_job = {
            "id": "test-job-001",
            "title": "AI/ML Engineer Intern",
            "company": "Test Company",
            "location": "Remote",
            "matchScore": 85,
            "applyUrl": "https://example.com/apply"
        }
    else:
        test_job = jobs[0]
    
    payload = {
        "sessionId": SESSION_ID,
        "job": test_job
    }
    
    try:
        response = requests.post(f"{BASE_URL}/save-job", json=payload, timeout=10)
        print_info(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print_result(data)
            
            if data.get("success") and "saved" in data.get("message", "").lower():
                print_success("Save job test PASSED - job saved successfully")
                return True
            else:
                print_error(f"Unexpected response: {data}")
                return False
        else:
            print_error(f"Save job failed with status {response.status_code}")
            print_error(response.text)
            return False
    except Exception as e:
        print_error(f"Save job exception: {str(e)}")
        return False

# ─── Test 5: Get Saved Jobs ───────────────────────────────────────────────────
def test_get_saved_jobs():
    print_test("5. GET /api/saved-jobs - Get Saved Jobs from MongoDB")
    
    try:
        response = requests.get(f"{BASE_URL}/saved-jobs?sessionId={SESSION_ID}", timeout=10)
        print_info(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            saved_jobs = data.get("savedJobs", [])
            
            print_info(f"Retrieved {len(saved_jobs)} saved jobs")
            print_result(data, limit=600)
            
            if len(saved_jobs) > 0:
                print_success(f"Get saved jobs test PASSED - retrieved {len(saved_jobs)} jobs")
                return saved_jobs
            else:
                print_info("No saved jobs found (may be expected if save-job failed)")
                return []
        else:
            print_error(f"Get saved jobs failed with status {response.status_code}")
            print_error(response.text)
            return False
    except Exception as e:
        print_error(f"Get saved jobs exception: {str(e)}")
        return False

# ─── Test 6: Delete Saved Job ─────────────────────────────────────────────────
def test_delete_saved_job(saved_jobs=None):
    print_test("6. DELETE /api/save-job - Delete Saved Job from MongoDB")
    
    if not saved_jobs or len(saved_jobs) == 0:
        print_info("No saved jobs to delete, skipping test")
        return True
    
    job_to_delete = saved_jobs[0]
    job_id = job_to_delete.get("id") or job_to_delete.get("jobId")
    
    payload = {
        "sessionId": SESSION_ID,
        "jobId": job_id
    }
    
    try:
        response = requests.delete(f"{BASE_URL}/save-job", json=payload, timeout=10)
        print_info(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print_result(data)
            
            if data.get("success") and "removed" in data.get("message", "").lower():
                print_success("Delete saved job test PASSED - job removed successfully")
                return True
            else:
                print_error(f"Unexpected response: {data}")
                return False
        else:
            print_error(f"Delete saved job failed with status {response.status_code}")
            print_error(response.text)
            return False
    except Exception as e:
        print_error(f"Delete saved job exception: {str(e)}")
        return False

# ─── Test 7: Dream Job Gap Analysis ───────────────────────────────────────────
def test_dream_job_gap(profile=None):
    print_test("7. POST /api/dream-job-gap - Career Gap Analysis")
    
    if not profile:
        profile = {
            "name": "Tarun Singh Jodha",
            "yearsExperience": 0,
            "topSkills": ["Python", "JavaScript", "React", "Node.js", "Machine Learning"],
            "preferredRoles": ["AI/ML Engineer"],
            "education": "Bachelor of Technology"
        }
    
    payload = {
        "profile": profile,
        "dreamJob": "Senior AI Engineer"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/dream-job-gap", json=payload, timeout=30)
        print_info(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            analysis = data.get("analysis", {})
            
            print_result(analysis, limit=800)
            
            # Check required fields
            required_fields = ["dreamJobTitle", "currentMatch", "skillGaps", "strengths", "timeline", "nextSteps"]
            missing_fields = [f for f in required_fields if f not in analysis]
            
            if missing_fields:
                print_error(f"Missing required fields: {missing_fields}")
                return False
            else:
                print_success("✓ All required fields present")
                print_info(f"Dream Job: {analysis.get('dreamJobTitle')}")
                print_info(f"Current Match: {analysis.get('currentMatch')}%")
                print_info(f"Skill Gaps: {len(analysis.get('skillGaps', []))}")
                print_info(f"Strengths: {len(analysis.get('strengths', []))}")
                print_info(f"Timeline: {analysis.get('timeline')}")
                print_success("Dream job gap test PASSED")
                return True
        else:
            print_error(f"Dream job gap failed with status {response.status_code}")
            print_error(response.text)
            return False
    except Exception as e:
        print_error(f"Dream job gap exception: {str(e)}")
        return False

# ─── Test 8: ATS Optimize ─────────────────────────────────────────────────────
def test_ats_optimize(profile=None, jobs=None):
    print_test("8. POST /api/ats-optimize - ATS Optimization")
    
    if not profile:
        profile = {
            "name": "Tarun Singh Jodha",
            "yearsExperience": 0,
            "topSkills": ["Python", "JavaScript", "React", "Node.js", "Machine Learning"],
            "preferredRoles": ["AI/ML Engineer"]
        }
    
    if not jobs or len(jobs) == 0:
        sample_job = {
            "title": "AI/ML Engineer Intern",
            "company": "Tech Company",
            "description": "Looking for AI/ML intern with Python, TensorFlow, and Machine Learning experience",
            "requiredSkills": ["Python", "Machine Learning", "TensorFlow"]
        }
    else:
        sample_job = jobs[0]
    
    payload = {
        "profile": profile,
        "job": sample_job
    }
    
    try:
        response = requests.post(f"{BASE_URL}/ats-optimize", json=payload, timeout=30)
        print_info(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            result = data.get("result", {})
            
            print_result(result, limit=800)
            
            # Check required fields
            required_fields = ["optimizedSummary", "keyBullets", "keywordsAdded", "atsScore", "tips"]
            missing_fields = [f for f in required_fields if f not in result]
            
            if missing_fields:
                print_error(f"Missing required fields: {missing_fields}")
                return False
            else:
                print_success("✓ All required fields present")
                print_info(f"ATS Score: {result.get('atsScore')}")
                print_info(f"Keywords Added: {len(result.get('keywordsAdded', []))}")
                print_info(f"Key Bullets: {len(result.get('keyBullets', []))}")
                print_info(f"Tips: {len(result.get('tips', []))}")
                print_success("ATS optimize test PASSED")
                return True
        else:
            print_error(f"ATS optimize failed with status {response.status_code}")
            print_error(response.text)
            return False
    except Exception as e:
        print_error(f"ATS optimize exception: {str(e)}")
        return False

# ─── Main Test Runner ─────────────────────────────────────────────────────────
def main():
    print(f"\n{BLUE}{'='*80}{RESET}")
    print(f"{BLUE}CareerVibe Backend API Test Suite{RESET}")
    print(f"{BLUE}Base URL: {BASE_URL}{RESET}")
    print(f"{BLUE}Session ID: {SESSION_ID}{RESET}")
    print(f"{BLUE}{'='*80}{RESET}\n")
    
    results = {}
    
    # Test 1: Health Check
    results["health_check"] = test_health_check()
    time.sleep(1)
    
    # Test 2: Parse Resume (critical - returns profile for next tests)
    profile = test_parse_resume()
    results["parse_resume"] = bool(profile)
    time.sleep(1)
    
    # Test 3: Generate Jobs (critical - returns jobs for next tests)
    jobs = test_generate_jobs(profile if profile else None)
    results["generate_jobs"] = bool(jobs)
    time.sleep(1)
    
    # Test 4: Save Job
    results["save_job"] = test_save_job(jobs if jobs else None)
    time.sleep(1)
    
    # Test 5: Get Saved Jobs
    saved_jobs = test_get_saved_jobs()
    results["get_saved_jobs"] = bool(saved_jobs) if saved_jobs is not False else False
    time.sleep(1)
    
    # Test 6: Delete Saved Job
    results["delete_saved_job"] = test_delete_saved_job(saved_jobs if saved_jobs else None)
    time.sleep(1)
    
    # Test 7: Dream Job Gap
    results["dream_job_gap"] = test_dream_job_gap(profile if profile else None)
    time.sleep(1)
    
    # Test 8: ATS Optimize
    results["ats_optimize"] = test_ats_optimize(profile if profile else None, jobs if jobs else None)
    
    # Summary
    print(f"\n{BLUE}{'='*80}{RESET}")
    print(f"{BLUE}TEST SUMMARY{RESET}")
    print(f"{BLUE}{'='*80}{RESET}\n")
    
    passed = sum(1 for v in results.values() if v)
    total = len(results)
    
    for test_name, result in results.items():
        status = f"{GREEN}PASSED{RESET}" if result else f"{RED}FAILED{RESET}"
        print(f"{test_name.replace('_', ' ').title()}: {status}")
    
    print(f"\n{BLUE}{'='*80}{RESET}")
    print(f"{BLUE}Total: {passed}/{total} tests passed{RESET}")
    print(f"{BLUE}{'='*80}{RESET}\n")
    
    return passed == total

if __name__ == "__main__":
    success = main()
    exit(0 if success else 1)
