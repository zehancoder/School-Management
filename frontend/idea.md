##### **School Dashboard-:**



###### **Frontend:**

**Tech-stack:** next.js, type-script, redux toolkit, auth;

 

***Student-panel:***



*Dashboard:*

1.    Overview (welcome message, student name)
2.    Today’s schedule
3.    Recent announcements
4.    Quick stats (attendance %, pending assignments)





*Profile:*

1. Personal info (name, class, roll, contact)
2. Guardian details
3. Edit profile
4. Profile photo upload





*Subjects:*

1. Subject list
2. Teacher name
3. Course materials (PDF, video, notes)
4. Syllabus





*Assignments:*

1. All assignments list
2. Submission status (submitted / pending)
3. Upload assignment (file)
4. Deadline tracking





*Results:*

1. Exam results
2. Subject-wise marks
3. GPA / Grade calculation
4. Download report card





*Attendance:*

1. Daily attendance record
2. Monthly summary
3. Percentage view





*Settings:*

1. Change password
2. Notification settings
3. Logout





###### **Student\*-\*panel-backend:**



*Dashboard:*

1  Get-me API\_\_ routes = /get-me\_\_ get method

 	email:

 	name:

 	password:

 	role: \[ student/teacher/admin ] (  jode student hoi tahole student profile crate shuru hobe/teacher hole teacher profile crate shuru hobe/admin )

2\. Announcement for student\_\_ routes = /students/announcement\_\_ get method

 	announcementTitle:

 	announcementDescription:

3\. assignments for student\_\_ routes = /student/assignments\_\_ get method

 	subject:

 	end-date:

 	start-date:

 	file?:

 	examTitle:

 	examDescription:





*Profile:*

1  get-student profile data api\_\_ routes = students/:studentId\_\_ get method

  email:

  password:

 	name:

 	roll:

 	class:

 	contact:

 	studentId: (ref of login token id)

 	profilePicture:

 	guardianContact:

2\. update-student-profile data api\_\_ routes = students/:studentId\_\_ patch method

  editable items is-

 	profilePicture:

 	contact:

 	guardianContact:



*Subject:*

*1*  get-all-subject depend on class\_\_ routes = students/:class\_\_ get method ( output all subject, class ar upore depend kore amra class onujai subject fetch korbo, ai api te shokol student class ar subject thakbe )

 	subjectName:

 	class:

 	teacher:

 	day:

 	startTime:

 	endTime:

2\. subject-meterials data api depend on class\_\_ routes = students/subject/meterials/:class\_\_ get method (output all subject material, aikhane shob class student ar subject material thakbe, jekhan thaka amra alada alada class ar upore depend kore data fetch korbo)

 	subjectName:

 	class:

 	img:

 	pdf:

3\. syllabus depend on class\_\_ and subject\_\_ routes = students/:class/:subject ( syllabus fetch hobe class and subject ar upore depend kore ) get method

 	subjectName:

 	class:

 	syllabusFile:



  *Assignment:*

*1*  geeting all assignment data depend on class\_\_ and subject\_\_ routes = students/assignment/:class/:subject get method ( ai api te shob subject ar and class assignment thakbe jekhan thaka amra class and subject ar upore depend kore assignment fetch korbo);

 	subjectName:

 	class:

 	assignmentFile:

 	assignmentStart:

 	assignmentEnd:

2\. upload assignment and track assignment data

 	subjectName:

 	class:

 	studentId:

 	roll:

 	studentName:

 	assignmentFile:

 	submitedDate:

 	status: \[submited, pending]

3\. get submitted assignment depend on studentId\_\_ routes = students/assignment/:studentId get method ( upload kora assignment gulo student ar id onujaye fetch kore assignment section a show korbo. )



  *Results:*

1 get exam result depend on studentId\_\_ routes = students/results/:studentId

 	examName:

 	examDate:

 	totalMarks:

 	obtainMarks:

 	studentId:

 	class:

 	status: {pass, fail}

2\. get subject wise marks depend on studentId and subjectName\_\_ routes = students/:studentId/:subjectName\_\_ get method ( subject and studentId ar upore nirbor kore subject wise data fetch korbo )

 	studentId:

 	class:

 	subjectName:

 	marks:

 

&nbsp; Attendance:

1 add student attendance depend on studentId and class\_\_ routes = students/attendance/:studentId/:class\_\_ post method ( add student attendance for add their daily attendance )

&nbsp;	studentId:

&nbsp;	class:

&nbsp;	isPresent: \[true, false]

2\. get student attendance depend on studentId and class\_\_ routes = students/attendance/:studentId/:calss\_\_ get method ( get student daily attendance depend on their studentId class, amra student a presentation dewar pore tader presentation aber fetch korbo tader profile a dekhanor jonno )



&nbsp; *Setting*:

1. update password depend on studentId and patch password

&nbsp;	

&nbsp;	

&nbsp;	



 

 

