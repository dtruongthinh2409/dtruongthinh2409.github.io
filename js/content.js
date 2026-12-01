/**
 * Toàn bộ chữ trên trang nằm ở file này.
 * Sửa tiếng Việt trong `vi`, tiếng Anh trong `en`, rồi mở lại index.html.
 * Mỗi mục là nội dung mẫu — thay bằng việc làm, bài viết và dự án của bạn.
 */
window.SITE = {
  name: "thinhdt",
  email: "email@example.com",
  github: "https://github.com/thinhdt",
  githubLabel: "github.com/thinhdt",

  greeting: {
    vi: "Xin chào, tôi là",
    en: "Hi, I'm",
  },

  roles: {
    vi: ["Kỹ sư mô phỏng", "Kỹ sư robot", "Kỹ sư phần mềm"],
    en: ["Simulation Engineer", "Robotics Engineer", "Software Engineer"],
  },

  intro: {
    vi: "Tôi làm về mô phỏng robot và phần mềm điều khiển. Trang này là chỗ tôi ghi lại việc đang làm, bài viết và dự án. Đoạn này là nội dung mẫu — hãy sửa trong js/content.js.",
    en: "I work on robot simulation and control software. This page is where I keep what I am building, writing, and shipping. This paragraph is sample copy — edit it in js/content.js.",
  },

  nav: [
    { id: "work", vi: "Công việc", en: "Work" },
    { id: "education", vi: "Học vấn", en: "Education" },
    { id: "writing", vi: "Bài viết", en: "Writing" },
    { id: "projects", vi: "Dự án", en: "Projects" },
    { id: "skills", vi: "Kỹ năng", en: "Skills" },
    { id: "contact", vi: "Liên hệ", en: "Contact" },
  ],

  work: {
    kicker: { vi: "Công việc", en: "Work" },
    title: { vi: "Việc đang làm", en: "What I work on" },
    items: [
      {
        org: { vi: "Nơi làm việc", en: "Your organization" },
        role: { vi: "Chức danh của bạn", en: "Your role" },
        dates: { vi: "2024 — nay", en: "2024 — Present" },
        summary: {
          vi: "Mô tả ngắn nhóm việc chính: mô phỏng, công cụ, hay sản phẩm bạn phụ trách.",
          en: "A short description of the work you own: simulation, tools, or the product you ship.",
        },
        highlights: [
          {
            title: { vi: "Một mảng việc cụ thể", en: "One area of the work" },
            body: {
              vi: "Viết 2–4 câu về việc bạn làm, kết quả, và công cụ dùng.",
              en: "Two to four sentences on what you did, the result, and the tools you used.",
            },
            points: {
              vi: [
                "Một kết quả đo được, hoặc một hệ thống bạn xây.",
                "Một việc thứ hai, đủ cụ thể để người đọc hình dung.",
              ],
              en: [
                "One measurable result, or a system you built.",
                "A second concrete piece of work.",
              ],
            },
            tags: ["Isaac Sim", "OpenUSD", "Python"],
          },
          {
            title: { vi: "Mảng việc thứ hai", en: "A second area" },
            body: {
              vi: "Thêm một khối nếu công việc có nhiều hướng. Xóa khối này nếu không cần.",
              en: "Add another block when the role has more than one thread. Delete this block if you do not need it.",
            },
            points: {
              vi: ["Điểm chính của mảng này."],
              en: ["The main point of this area."],
            },
            tags: ["ROS 2", "PhysX"],
          },
        ],
      },
    ],
  },

  education: {
    kicker: { vi: "Học vấn", en: "Education" },
    title: { vi: "Học vấn và nghiên cứu", en: "Education and research" },
    items: [
      {
        school: { vi: "Tên trường", en: "School name" },
        degree: {
          vi: "Bằng cấp, ngành",
          en: "Degree and field",
        },
        dates: { vi: "Năm — năm", en: "Year — year" },
        detail: {
          vi: "Một câu về luận văn, lab, hoặc hướng bạn theo đuổi.",
          en: "One sentence on the thesis, lab, or direction you followed.",
        },
      },
    ],
  },

  writing: {
    kicker: { vi: "Bài viết", en: "Writing" },
    title: { vi: "Bài viết và buổi nói", en: "Writing and talks" },
    items: [
      {
        title: {
          vi: "Tên bài báo hoặc buổi nói",
          en: "Paper or talk title",
        },
        venue: { vi: "Hội nghị hoặc tạp chí, năm", en: "Venue, year" },
        href: "",
      },
      {
        title: {
          vi: "Bài thứ hai",
          en: "A second piece",
        },
        venue: { vi: "Nơi đăng, năm", en: "Venue, year" },
        href: "",
      },
    ],
  },

  projects: {
    kicker: { vi: "Dự án", en: "Projects" },
    title: { vi: "Dự án và việc làm thêm", en: "Projects and side work" },
    items: [
      {
        label: { vi: "Mô phỏng", en: "Simulation" },
        title: { vi: "Tên dự án", en: "Project name" },
        meta: { vi: "Bối cảnh · công cụ", en: "Context · tools" },
        body: {
          vi: "Dự án làm được gì, và phần bạn phụ trách.",
          en: "What the project does, and the part you owned.",
        },
      },
      {
        label: { vi: "Phần mềm", en: "Software" },
        title: { vi: "Tên dự án thứ hai", en: "Second project" },
        meta: { vi: "Bối cảnh · công cụ", en: "Context · tools" },
        body: {
          vi: "Xóa mục này nếu bạn chỉ muốn giữ một dự án.",
          en: "Delete this item if you only want one project.",
        },
      },
    ],
  },

  skills: {
    kicker: { vi: "Kỹ năng", en: "Skills" },
    title: { vi: "Công cụ hay dùng", en: "Tools I use" },
    groups: [
      {
        title: { vi: "Mô phỏng", en: "Simulation" },
        items: ["Isaac Sim", "Isaac Lab", "OpenUSD", "PhysX"],
      },
      {
        title: { vi: "Phần mềm", en: "Software" },
        items: ["Python", "C++", "ROS 2"],
      },
      {
        title: { vi: "Khác", en: "Other" },
        items: ["Linux", "Git"],
      },
    ],
  },

  contact: {
    kicker: { vi: "Liên hệ", en: "Contact" },
    title: { vi: "Viết cho tôi", en: "Write to me" },
    body: {
      vi: "Muốn nói về mô phỏng, robot, hoặc một dự án, cứ gửi thư.",
      en: "If you want to talk about simulation, robots, or a project, send a note.",
    },
  },
};
