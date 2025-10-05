import { generateSerial } from "../utils/hash.js";

const STORAGE_KEY = "microcourses_db_v1";

function now() {
  return new Date().toISOString();
}

function loadDb() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw);
  const seed = {
    creatorApplications: [],
    users: [
      {
        id: "user-admin",
        name: "Admin",
        email: "admin@example.com",
        role: "admin",
      },
      {
        id: "user-creator",
        name: "Creator Alice",
        email: "alice.creator@example.com",
        role: "creator",
      },
      {
        id: "user-learner",
        name: "Rene Learner",
        email: "rene.learner@example.com",
        role: "learner",
      },
    ],
    courses: [
      // example published course
      {
        id: "course-1",
        title: "Intro to HTML",
        description: "A tiny starter course to HTML basics.",
        creatorId: "user-creator",
        lessons: [
          {
            id: "l1",
            title: "What is HTML?",
            order: 1,
            content: "HTML is the skeleton of the web.",
            transcript: "HTML is the skeleton of the web.",
          },
          {
            id: "l2",
            title: "Basic tags",
            order: 2,
            content: "Learn about h1, p, a and img tags.",
            transcript: "Learn about h1, p, a and img tags.",
          },
        ],
        status: "published",
        published: true,
        createdAt: now(),
      },
    ],
    enrollments: [],
    certificates: [],
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  return seed;
}
function saveDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function generateId(prefix = "id") {
  return `${prefix}-${Date.now().toString(36)}-${Math.floor(
    Math.random() * 1000
  )}`;
}

export const mockApi = {
  applyCreator: (application) =>
    new Promise((res) => {
      const db = loadDb();
      const app = {
        id: generateId("app"),
        ...application,
        status: "pending",
        createdAt: now(),
      };
      db.creatorApplications.push(app);
      saveDb(db);
      setTimeout(() => res(app), 300);
    }),

  adminApproveApplication: (appId) =>
    new Promise((res, rej) => {
      const db = loadDb();
      const app = db.creatorApplications.find((a) => a.id === appId);
      if (!app) return rej(new Error("Application not found"));
      app.status = "approved";
      const user = {
        id: generateId("user"),
        name: app.name,
        email: app.email,
        role: "creator",
        bio: app.bio,
      };
      db.users.push(user);
      saveDb(db);
      setTimeout(() => res({ app, user }), 300);
    }),

  createCourse: (creatorId, courseData) =>
    new Promise((res, rej) => {
      const db = loadDb();
      // validate unique lesson order
      const orders = courseData.lessons.map((l) => l.order);
      const uniqueOrders = new Set(orders);
      if (uniqueOrders.size !== orders.length)
        return rej(new Error("Lesson orders must be unique"));
      const course = {
        id: generateId("course"),
        title: courseData.title,
        description: courseData.description,
        creatorId,
        lessons: courseData.lessons.map((l) => ({
          id: generateId("lesson"),
          ...l,
        })),
        status: "review",
        published: false,
        createdAt: now(),
      };
      db.courses.push(course);
      saveDb(db);
      setTimeout(() => res(course), 300);
    }),

  adminApproveCourse: (courseId) =>
    new Promise((res, rej) => {
      const db = loadDb();
      const course = db.courses.find((c) => c.id === courseId);
      if (!course) return rej(new Error("Course not found"));
      course.status = "published";
      course.published = true;
      saveDb(db);
      setTimeout(() => res(course), 300);
    }),

  getPublishedCourses: () =>
    new Promise((res) => {
      const db = loadDb();
      const list = db.courses.filter((c) => c.published);
      setTimeout(() => res(list), 200);
    }),
  getCourseById: (id) =>
    new Promise((res, rej) => {
      const db = loadDb();
      const course = db.courses.find((c) => c.id === id);
      if (!course) return rej(new Error("Not found"));
      setTimeout(() => res(course), 200);
    }),

  enrollCourse: (userId, courseId) =>
    new Promise((res, rej) => {
      const db = loadDb();
      const already = db.enrollments.find(
        (e) => e.userId === userId && e.courseId === courseId
      );
      if (already) return res(already);
      const enrollment = {
        id: generateId("enr"),
        userId,
        courseId,
        completedLessons: [],
        enrolledAt: now(),
      };
      db.enrollments.push(enrollment);
      saveDb(db);
      setTimeout(() => res(enrollment), 200);
    }),

  getEnrollment: (userId, courseId) =>
    new Promise((res) => {
      const db = loadDb();
      const e = db.enrollments.find(
        (x) => x.userId === userId && x.courseId === courseId
      );
      setTimeout(() => res(e || null), 200);
    }),
  completeLesson: async (userId, lessonId) => {
    // find course that contains this lesson
    const db = loadDb();
    const course = db.courses.find((c) =>
      c.lessons.some((l) => l.id === lessonId)
    );
    if (!course) throw new Error("Course/Lesson not found");
    const enrollment = db.enrollments.find(
      (e) => e.userId === userId && e.courseId === course.id
    );
    if (!enrollment) throw new Error("User not enrolled");
    if (!enrollment.completedLessons.includes(lessonId))
      enrollment.completedLessons.push(lessonId);
    saveDb(db);
    // check completion
    if (enrollment.completedLessons.length >= course.lessons.length) {
      // issue certificate
      const serial = await generateSerial(userId, course.id);
      const cert = {
        id: generateId("cert"),
        userId,
        courseId: course.id,
        serial,
        issuedAt: now(),
      };
      db.certificates.push(cert);
      saveDb(db);
      return { enrollment, completed: true, certificate: cert };
    }
    return { enrollment, completed: false };
  },
  getUserCertificates: (userId) =>
    new Promise((res) => {
      const db = loadDb();
      const list = db.certificates.filter((c) => c.userId === userId);
      setTimeout(() => res(list), 200);
    }),

  getCreatorApplications: () =>
    new Promise((res) => {
      const db = loadDb();
      setTimeout(() => res(db.creatorApplications), 200);
    }),

  getCoursesForReview: () =>
    new Promise((res) => {
      const db = loadDb();
      setTimeout(
        () => res(db.courses.filter((c) => c.status === "review")),
        200
      );
    }),

  // helper to get all enrollments for a user
  getUserEnrollments: (userId) =>
    new Promise((res) => {
      const db = loadDb();
      const items = db.enrollments.filter((e) => e.userId === userId);
      setTimeout(() => res(items), 200);
    }),
};
