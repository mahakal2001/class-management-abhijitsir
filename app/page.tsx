"use client";

import { useState } from "react";
import {
  Bell,
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  LayoutDashboard,
  MoreHorizontal,
  Plus,
  Search,
  Users,
  X
} from "lucide-react";

type Page = "dashboard" | "courses" | "create" | "students" | "insights";

const courses = [
  {
    name: "Physics Masterclass",
    grade: "Grade 12",
    students: 28,
    attendance: "86%",
    color: "purple"
  },
  {
    name: "Organic Chemistry",
    grade: "Grade 11",
    students: 24,
    attendance: "78%",
    color: "orange"
  },
  {
    name: "Mathematics Foundation",
    grade: "Grade 10",
    students: 32,
    attendance: "91%",
    color: "teal"
  },
  {
    name: "Biology Essentials",
    grade: "Grade 11",
    students: 22,
    attendance: "72%",
    color: "rose"
  },
  {
    name: "English Literature",
    grade: "Grade 10",
    students: 26,
    attendance: "88%",
    color: "blue"
  },
  {
    name: "Computer Science",
    grade: "Grade 12",
    students: 18,
    attendance: "94%",
    color: "dark"
  }
];

const students = [
  ["Aarav Sharma", "Physics Masterclass", "94%", "A+", "12 min ago"],
  ["Ananya Das", "Organic Chemistry", "91%", "A", "28 min ago"],
  ["Rohan Gupta", "Mathematics Foundation", "88%", "A", "1 hour ago"],
  ["Ishita Roy", "Physics Masterclass", "86%", "B+", "2 hours ago"],
  ["Vihaan Patel", "Biology Essentials", "82%", "B+", "3 hours ago"],
  ["Maya Singh", "English Literature", "96%", "A+", "4 hours ago"]
];

function Sidebar({
  page,
  setPage
}: {
  page: Page;
  setPage: (value: Page) => void;
}) {
  const menu = [
    { id: "dashboard", label: "Overview", icon: LayoutDashboard },
    { id: "courses", label: "Courses", icon: BookOpen },
    { id: "students", label: "Students", icon: Users },
    { id: "insights", label: "Insights", icon: ChartNoAxesCombined }
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brandLogo">
          <GraduationCap size={22} />
        </div>
        <span>classflow</span>
      </div>

      <p className="menuTitle">WORKSPACE</p>

      <nav>
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              className={`navItem ${page === item.id ? "active" : ""}`}
              onClick={() => setPage(item.id as Page)}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebarBottom">
        <div className="upgradeBox">
          <strong>✦ Unlock more</strong>
          <p>Upgrade to manage unlimited classes and learners.</p>
          <button>View plans</button>
        </div>

        <div className="profile">
          <div className="avatar">BM</div>
          <div>
            <b>Bhim M.</b>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="searchBox">
        <Search size={18} />
        <input placeholder="Search courses, students..." />
      </div>

      <div className="headerRight">
        <button className="bell">
          <Bell size={19} />
          <i />
        </button>
        <div className="avatar">BM</div>
      </div>
    </header>
  );
}

function Title({
  eyebrow,
  title,
  description,
  action,
  onAction
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="titleRow">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="description">{description}</p>
      </div>

      {action && (
        <button className="primaryButton" onClick={onAction}>
          <Plus size={17} />
          {action}
        </button>
      )}
    </div>
  );
}

function Metric({
  title,
  value,
  growth,
  icon: Icon
}: {
  title: string;
  value: string;
  growth: string;
  icon: React.ElementType;
}) {
  return (
    <div className="metric">
      <div className="metricIcon">
        <Icon size={20} />
      </div>
      <p>{title}</p>
      <h2>{value}</h2>
      <small>
        ↗ {growth} <span>vs last month</span>
      </small>
    </div>
  );
}

function Dashboard({ setPage }: { setPage: (value: Page) => void }) {
  const schedule = [
    ["09:00", "Physics · Grade 12", "Quantum mechanics", "purple"],
    ["11:30", "Chemistry · Grade 11", "Alcohols, phenols & ethers", "orange"],
    ["14:00", "Mathematics · Grade 10", "Trigonometry revision", "teal"],
    ["16:30", "Physics · Grade 12", "Doubt clearing session", "blue"]
  ];

  return (
    <>
      <Title
        eyebrow="WEDNESDAY, 15 JULY"
        title="Good afternoon, Bhim ✦"
        description="Here's what's happening with your classes today."
        action="Create course"
        onAction={() => setPage("create")}
      />

      <section className="metricGrid">
        <Metric title="Active students" value="1,284" growth="12.5%" icon={Users} />
        <Metric title="Avg. attendance" value="87.4%" growth="4.2%" icon={ChartNoAxesCombined} />
        <Metric title="Assignments done" value="642" growth="8.1%" icon={CheckCircle2} />
        <Metric title="Hours taught" value="128.5" growth="6.8%" icon={CalendarDays} />
      </section>

      <section className="twoColumn">
        <div className="card">
          <div className="cardTitle">
            <div>
              <h2>Today&apos;s schedule</h2>
              <p>4 sessions scheduled</p>
            </div>
            <button className="textButton">
              View calendar <ChevronRight size={15} />
            </button>
          </div>

          {schedule.map((item) => (
            <div className="schedule" key={item[0]}>
              <b>{item[0]}</b>
              <i className={`dot ${item[3]}`} />
              <div>
                <strong>{item[1]}</strong>
                <small>{item[2]} · Room 204</small>
              </div>
              <button className="moreButton">
                <MoreHorizontal size={19} />
              </button>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="cardTitle">
            <div>
              <h2>Class performance</h2>
              <p>Attendance over the last 7 days</p>
            </div>
            <button className="outlineButton">This week</button>
          </div>

          <div className="barChart">
            {[52, 72, 64, 84, 76, 92, 80].map((height, index) => (
              <div className="bar" key={index}>
                <span style={{ height: `${height}%` }} />
                <small>{["M", "T", "W", "T", "F", "S", "S"][index]}</small>
              </div>
            ))}
          </div>

          <div className="chartFooter">
            <span>● Attendance <b>87.4%</b></span>
            <strong>↗ 4.2% vs last week</strong>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="cardTitle">
          <div>
            <h2>Popular courses</h2>
            <p>Based on student engagement this month</p>
          </div>
          <button className="textButton" onClick={() => setPage("courses")}>
            View all <ChevronRight size={15} />
          </button>
        </div>

        {courses.slice(0, 3).map((course) => (
          <div className="courseLine" key={course.name}>
            <div className={`courseIcon ${course.color}`}>{course.name[0]}</div>

            <div className="courseName">
              <strong>{course.name}</strong>
              <small>{course.grade} · {course.students} students</small>
            </div>

            <div className="progress">
              <span style={{ width: course.attendance }} />
            </div>

            <b>{course.attendance}</b>
          </div>
        ))}
      </section>
    </>
  );
}

function Courses({ setPage }: { setPage: (value: Page) => void }) {
  return (
    <>
      <Title
        eyebrow="ACADEMIC MANAGEMENT"
        title="Your courses"
        description="Organise curriculum, learners and classroom activities."
        action="Create course"
        onAction={() => setPage("create")}
      />

      <section className="card tableCard">
        <div className="tools">
          <div className="tableSearch">
            <Search size={17} />
            <input placeholder="Search courses" />
          </div>
          <button className="outlineButton">Filter</button>
          <button className="outlineButton">All grades</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Course</th>
              <th>Grade</th>
              <th>Students</th>
              <th>Attendance</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {courses.map((course) => (
              <tr key={course.name}>
                <td>
                  <div className="tableCourse">
                    <span className={`courseIcon mini ${course.color}`}>
                      {course.name[0]}
                    </span>
                    <b>{course.name}</b>
                  </div>
                </td>
                <td>{course.grade}</td>
                <td>{course.students} learners</td>
                <td>{course.attendance}</td>
                <td><span className="status">Active</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

function CreateCourse({ setPage }: { setPage: (value: Page) => void }) {
  const [success, setSuccess] = useState(false);

  function submit() {
    setSuccess(true);

    setTimeout(() => {
      setPage("courses");
    }, 1000);
  }

  return (
    <>
      <button className="backButton" onClick={() => setPage("courses")}>
        ← Back to courses
      </button>

      <Title
        eyebrow="NEW COURSE"
        title="Create a course"
        description="Set up the essentials. You can add lessons and students next."
      />

      <div className="steps">
        <b>1 Course details</b>
        <span />
        <em>2 Curriculum</em>
        <span />
        <em>3 Invite students</em>
      </div>

      <section className="card formCard">
        <h2>Course details</h2>
        <p>Start with the basic information for your course.</p>

        <div className="formGrid">
          <label>
            Course title
            <input placeholder="e.g. Physics Masterclass" />
          </label>

          <label>
            Course code
            <input placeholder="e.g. PHY-12A" />
          </label>

          <label>
            Grade level
            <select defaultValue="">
              <option value="" disabled>Select grade</option>
              <option>Grade 10</option>
              <option>Grade 11</option>
              <option>Grade 12</option>
            </select>
          </label>

          <label>
            Subject
            <select defaultValue="">
              <option value="" disabled>Select subject</option>
              <option>Physics</option>
              <option>Chemistry</option>
              <option>Mathematics</option>
            </select>
          </label>

          <label>
            Course duration
            <select defaultValue="">
              <option value="" disabled>Choose duration</option>
              <option>4 Weeks</option>
              <option>8 Weeks</option>
              <option>12 Weeks</option>
            </select>
          </label>

          <label>
            Classroom
            <select defaultValue="">
              <option value="" disabled>Choose classroom</option>
              <option>Room 204</option>
              <option>Room 118</option>
              <option>Online</option>
            </select>
          </label>
        </div>

        <label className="descriptionField">
          Course description
          <textarea placeholder="Write a short description about this course..." />
        </label>

        <div className="formFooter">
          <button className="cancelButton" onClick={() => setPage("courses")}>
            Cancel
          </button>
          <button className="primaryButton" onClick={submit}>
            {success ? "✓ Course saved" : "Save & continue"}
          </button>
        </div>
      </section>
    </>
  );
}

function Students() {
  return (
    <>
      <Title
        eyebrow="LEARNER DIRECTORY"
        title="Students"
        description="Track learner progress and engagement in one place."
        action="Add student"
      />

      <section className="smallMetricGrid">
        <Metric title="Total enrolled" value="1,284" growth="8.5%" icon={Users} />
        <Metric title="Average score" value="84.6%" growth="2.3%" icon={CheckCircle2} />
        <Metric title="Need attention" value="38" growth="5.2%" icon={Bell} />
      </section>

      <section className="card tableCard">
        <div className="tools">
          <div className="tableSearch">
            <Search size={17} />
            <input placeholder="Search students" />
          </div>
          <button className="outlineButton">Export</button>
        </div>

        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Attendance</th>
              <th>Performance</th>
              <th>Last active</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student[0]}>
                <td>
                  <div className="tableCourse">
                    <span className="studentAvatar">
                      {student[0].split(" ").map((word) => word[0]).join("")}
                    </span>
                    <b>{student[0]}</b>
                  </div>
                </td>
                <td>{student[1]}</td>
                <td>{student[2]}</td>
                <td><span className="grade">{student[3]}</span></td>
                <td>{student[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

function Insights() {
  return (
    <>
      <Title
        eyebrow="ANALYTICS"
        title="Learning insights"
        description="See the trends behind your classroom's progress."
      />

      <section className="metricGrid">
        <Metric title="Completion rate" value="82.8%" growth="3.8%" icon={CheckCircle2} />
        <Metric title="Avg. quiz score" value="84.6%" growth="2.3%" icon={ChartNoAxesCombined} />
        <Metric title="Engagement" value="76.2%" growth="5.1%" icon={Users} />
        <Metric title="Retention" value="91.3%" growth="1.8%" icon={CalendarDays} />
      </section>

      <section className="twoColumn">
        <div className="card">
          <div className="cardTitle">
            <div>
              <h2>Course engagement</h2>
              <p>Student activity compared with completion</p>
            </div>
            <span className="status">Live data</span>
          </div>

          <svg className="lineChart" viewBox="0 0 600 210">
            <path
              d="M0 170 C55 120 90 180 142 115 S220 160 290 72 S370 125 425 63 S530 110 600 35"
              className="linePurple"
            />
            <path
              d="M0 194 C70 175 96 128 150 165 S248 90 305 148 S390 76 445 123 S540 55 600 95"
              className="lineOrange"
            />
          </svg>

          <div className="chartFooter">
            <span>● Engagement</span>
            <b className="orangeText">● Completion</b>
          </div>
        </div>

        <div className="card">
          <div className="cardTitle">
            <div>
              <h2>Top performing</h2>
              <p>Courses with highest completion</p>
            </div>
          </div>

          {courses.slice(0, 3).map((course, index) => (
            <div className="rank" key={course.name}>
              <b>0{index + 1}</b>
              <span>{course.name}</span>
              <strong>{94 - index * 3}%</strong>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default function Home() {
  const [page, setPage] = useState<Page>("dashboard");
  const [showDemoNote, setShowDemoNote] = useState(true);

  return (
    <main className="app">
      <Sidebar page={page} setPage={setPage} />

      <div className="content">
        <Header />

        <article className="page">
          {page === "dashboard" && <Dashboard setPage={setPage} />}
          {page === "courses" && <Courses setPage={setPage} />}
          {page === "create" && <CreateCourse setPage={setPage} />}
          {page === "students" && <Students />}
          {page === "insights" && <Insights />}
        </article>
      </div>

      {showDemoNote && (
        <div className="demoNote">
          Premium ClassFlow demo UI
          <button onClick={() => setShowDemoNote(false)}>
            <X size={15} />
          </button>
        </div>
      )}
    </main>
  );
}