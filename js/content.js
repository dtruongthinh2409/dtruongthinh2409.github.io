/**
 * All site content (Vietnamese + English) lives in this file.
 * - Replace `experience.current.org` whenever you want to display your exact company name publicly.
 * - Add `heroImage: "assets/..."` or `media: "assets/..."` on any item to replace schematics with real renders/videos.
 */
window.SITE = {
  brand: "thinhdt",
  name: {
    vi: "Đặng Trường Thịnh",
    en: "Dang Truong Thinh",
  },
  heroImage: "", // Optional: e.g. "assets/hero-blender-render.webp"
  email: "dtruongthinh2409@gmail.com",
  linkedin: "https://www.linkedin.com/in/dangtruongthinh",
  linkedinLabel: "linkedin.com/in/dangtruongthinh",
  github: "https://github.com/dtruongthinh2409",
  githubLabel: "github.com/dtruongthinh2409",

  greeting: {
    vi: "Xin chào, tôi là",
    en: "Hi, I'm",
  },

  roles: {
    vi: [
      "Simulation Robotics Engineer",
      "Simulation Engineer",
      "Digital Twins Engineer",
    ],
    en: [
      "Simulation Robotics Engineer",
      "Simulation Engineer",
      "Digital Twins Engineer",
    ],
  },

  rolePills: [
    "Simulation Robotics Engineer",
    "Simulation Engineer",
    "Digital Twins",
  ],

  intro: {
    vi: "Đam mê kết nối thế giới thực và thế giới ảo — xây dựng mô phỏng chuẩn vật lý và Digital Twins giúp robot tự hành huấn luyện, kiểm chứng và vận hành tin cậy ngoài đời thực.",
    en: "Passionate about bridging the physical and virtual worlds—building physics-accurate simulations and digital twins that help autonomous robots train, validate, and deploy reliably in the real world.",
  },

  heroCta: {
    projects: { vi: "Xem dự án", en: "Explore Projects" },
    experience: { vi: "Kinh nghiệm", en: "Experience" },
    github: { vi: "GitHub", en: "GitHub" },
  },

  nav: [
    { id: "experience", vi: "Kinh nghiệm", en: "Experience" },
    { id: "focus", vi: "Chuyên môn", en: "Focus" },
    { id: "projects", vi: "Dự án", en: "Projects" },
    { id: "education", vi: "Học vấn", en: "Education" },
    { id: "skills", vi: "Kỹ năng", en: "Skills" },
    { id: "contact", vi: "Liên hệ", en: "Contact" },
  ],

  statusLabels: {
    completed: { vi: "Đã hoàn thành", en: "Completed" },
    in_progress: { vi: "Đang phát triển", en: "In Progress" },
    planned: { vi: "Lộ trình R&D", en: "Roadmap" },
  },

  trackFilters: [
    { id: "all", vi: "Tất cả", en: "All" },
    { id: "shipped", vi: "Đã triển khai (3)", en: "Shipped (3)" },
    { id: "roadmap", vi: "Lộ trình R&D (4)", en: "R&D Roadmap (4)" },
    { id: "sim-robotics", vi: "Simulation Robotics", en: "Simulation Robotics" },
    { id: "sim-eng", vi: "Simulation Engineering", en: "Simulation Engineering" },
    { id: "digital-twins", vi: "Digital Twins", en: "Digital Twins" },
  ],

  experience: {
    kicker: { vi: "Kinh nghiệm làm việc", en: "Work Experience" },
    title: {
      vi: "Kinh nghiệm thực chiến Robotics & Simulation",
      en: "Robotics Simulation & Engineering Experience",
    },
    current: {
      // TODO: Thay bằng tên công ty chính thức khi bạn muốn công khai
      org: {
        vi: "Tự động hóa & Robotics Công nghiệp",
        en: "Industrial Automation & Robotics",
      },
      role: {
        vi: "Kỹ sư Tự động hóa (Mô phỏng Robotics · Toàn thời gian)",
        en: "Automation Engineer (Robotics Simulation · Full-time)",
      },
      dates: { vi: "03/2026 — Hiện tại", en: "Mar 2026 — Present" },
      summary: {
        vi: "Phụ trách mô phỏng robotics đa nền tảng (MuJoCo, Isaac Sim, Blender), hỗ trợ trực tiếp các nhóm perception, navigation, manipulation và cơ khí trên các dự án inspection, mobile cobot và tự động hóa nhà máy.",
        en: "Focused on multi-engine robotics simulation across MuJoCo, Isaac Sim, and Blender—supporting perception, navigation, manipulation, and mechanical teams across inspection, mobile manipulation, and factory automation projects.",
      },
      highlights: [
        {
          visual: "cadPipeline",
          title: {
            vi: "Nền tảng mô phỏng nội bộ, SIL & Thư viện Sim-Ready Assets",
            en: "Internal Simulation Platform, SIL Interfaces & Sim-Ready Asset Library",
          },
          body: {
            vi: "Xây dựng nền tảng mô phỏng đa robot từ đầu kèm thư viện asset chuẩn hóa từ CAD sang nhiều định dạng, giúp các nhóm thuật toán SLAM, navigation và motion planning kiểm chứng trước khi chạy phần cứng.",
            en: "Built a modular internal simulation platform and cross-format CAD-to-SimReady asset library enabling SLAM, navigation, and motion-planning teams to benchmark and validate stacks before hardware trials.",
          },
          points: {
            vi: [
              "Xây dựng nền tảng mô phỏng với giao tiếp điều khiển/cảm biến ROS 2, cấu hình scene mô-đun, vật cản động và tối ưu hiệu năng cho đội SLAM & Navigation.",
              "Chuẩn hóa thư viện sim-ready assets dùng chung (robot, tay gắp, cảm biến, đồ gá công nghiệp) từ CAD sang URDF, OpenUSD và MJCF — đồng nhất động học và hình học va chạm.",
              "Triển khai giao tiếp Software-in-the-Loop (SIL) (thực thi quỹ đạo, trạng thái robot, bản đồ vật cản) tích hợp bộ lập kế hoạch chuyển động cho hệ dual-arm mobile manipulator.",
            ],
            en: [
              "Built an internal simulation platform with ROS 2 control/sensor interfaces, modular scenes, dynamic obstacles, and runtime optimizations for SLAM and navigation benchmarking.",
              "Standardized a shared sim-ready asset library (robots, grippers, sensors, industrial fixtures) converted from CAD across URDF, OpenUSD, and MJCF with consistent kinematics and collision geometry.",
              "Implemented Software-in-the-Loop (SIL) interfaces (trajectory execution, robot state, obstacle-map exchange) integrating external motion planners to validate dual-arm pick-and-place flows before hardware trials.",
            ],
          },
          tags: ["ROS 2", "URDF / MJCF / OpenUSD", "SIL Testing", "Dual-Arm Mobile Cobot", "Sim-Ready Assets"],
        },
        {
          visual: "mujocoRgbd",
          title: {
            vi: "Plugin RGB-D trên MuJoCo, Blender Digital Twins & Tích hợp Hiện trường",
            en: "MuJoCo RGB-D Plugin, Blender Digital Twins & Field-to-Bringup",
          },
          body: {
            vi: "Phát triển cảm biến ảo và pipeline dữ liệu tổng hợp trên MuJoCo, kết hợp Blender dựng cảnh 3D/animation demo nhà máy (tách lớp MuJoCo vật lý & Blender dựng hình) và hỗ trợ thiết kế cơ khí, bringup robot thật.",
            en: "Developed custom MuJoCo RGB-D sensor tooling and multi-camera synthetic data workflows alongside Blender 3D digital twin demos, on-site factory surveys, mechanical design verification, and hardware bringup.",
          },
          points: {
            vi: [
              "Phát triển plugin camera RGB-D cho MuJoCo (RGB, depth, segmentation) mô phỏng sát camera thực tế và quy trình sinh dữ liệu tổng hợp đa camera, xử lý sai lệch hệ trục tọa độ & tư thế camera.",
              "Trực tiếp đi khảo sát hiện trường nhà máy, dựng scene & animation 3D digital twin bằng Blender (tách lớp MuJoCo làm physics engine, Blender làm rendering engine) phục vụ đánh giá giải pháp & demo.",
              "Thiết kế cụm cơ khí (FreeCAD/CAD) phục vụ bài toán 3D inspection & mobile cobot, kiểm chứng trước trên mô phỏng rồi hỗ trợ gia công, tích hợp phần cứng và bringup hệ thống.",
            ],
            en: [
              "Developed a MuJoCo RGB-D camera plugin (RGB, depth, segmentation) mirroring physical cameras and built multi-camera synthetic data workflows, resolving coordinate-frame and pose discrepancies.",
              "Conducted on-site factory feasibility surveys and built 3D digital twin scenes & animations in Blender (decoupling MuJoCo physics with Blender rendering) for customer demos and layout validation.",
              "Designed mechanical assemblies (FreeCAD/CAD) for 3D inspection and mobile manipulation, validated in simulation prior to fabrication, and supported hardware integration and system bringup.",
            ],
          },
          tags: ["MuJoCo RGB-D Plugin", "Blender (Render & Anim)", "Synthetic Data", "Factory Surveys", "Mechanical & Bringup"],
        },
      ],
    },
    previousTitle: {
      vi: "Chặng đường trước đó",
      en: "Previous Experience",
    },
    previous: [
      {
        org: {
          vi: "Freelance & RoboLearn",
          en: "Freelance & RoboLearn",
        },
        role: {
          vi: "Kỹ sư Mô phỏng Robotics (Freelance) & Giảng viên bán thời gian",
          en: "Freelance Robotics Simulation Engineer & Part-time Instructor",
        },
        dates: { vi: "10/2025 — 02/2026", en: "Oct 2025 — Feb 2026" },
        summary: {
          vi: "Thực hiện các dự án mô phỏng robot cho khách hàng đồng thời giảng dạy chuyên sâu về ROS 2 và mô phỏng robotics.",
          en: "Delivered client robotics simulation projects while teaching practical ROS 2 and robotics simulation courses.",
        },
        points: {
          vi: [
            "Freelance (Simulation): xây dựng môi trường mô phỏng, mô hình robot và kịch bản kiểm thử theo bài toán thực tế của khách hàng.",
            "RoboLearn (Giảng viên bán thời gian): giảng dạy khóa học ROS 2 về mô phỏng robot, xử lý cảm biến, navigation, ước lượng trạng thái và tích hợp AI.",
          ],
          en: [
            "Freelance (Simulation): delivered robotics simulation environments, custom robot models, and test workflows for clients.",
            "RoboLearn (Part-time Instructor): taught ROS 2 courses covering robot simulation, sensor processing, navigation, state estimation, and AI integration.",
          ],
        },
        tags: ["ROS 2", "Robot Simulation", "Navigation", "Teaching", "State Estimation"],
      },
      {
        org: {
          vi: "Leon Legion LLC · Atomix Robotics",
          en: "Leon Legion LLC · Atomix Robotics",
        },
        orgHref: "https://www.linkedin.com/company/atomixrobotics/",
        role: {
          vi: "Kỹ sư Robotics (Toàn thời gian) — Dự án Robot vệ sinh tự hành",
          en: "Robotics Engineer (Full-time) — Autonomous Restroom Cleaning Robot",
        },
        dates: { vi: "04/2024 — 09/2025", en: "Apr 2024 — Sep 2025" },
        summary: {
          vi: "Kỹ sư robotics nòng cốt phát triển nền tảng mobile manipulation tự hành từ thiết kế, mô phỏng (Gazebo & Isaac Sim), phần cứng điện/PCB đến chạy thử thực tế.",
          en: "Core robotics engineer building an autonomous mobile manipulation platform across simulation (Gazebo & Isaac Sim), navigation, manipulation, PCB/electrical integration, and real-world bringup.",
        },
        points: {
          vi: [
            "Xây dựng môi trường mô phỏng trên Gazebo & Isaac Sim, chuyển CAD sang URDF/Xacro, kiểm chứng cây TF, mô hình va chạm và vị trí cảm biến đảm bảo khớp sim-to-real.",
            "Thiết lập mô phỏng đa robot (đế di động + tay máy xArm7) qua OmniGraph ROS 2 bridge; phối hợp Nav2 và MoveIt 2 kiểm chứng chuỗi gắp/thả – di chuyển.",
            "Thiết kế PCB, lắp ráp và tích hợp cụm thay đầu kẹp chân không (vacuum-gripper tool changer) giao tiếp serial/ROS 2 với xArm7.",
            "Cấu hình driver LiDAR, IMU, cảm biến siêu âm, sensor fusion, đấu nối điện/phân phối nguồn và tinh chỉnh SLAM/Nav2 từ mô phỏng ra robot thật.",
          ],
          en: [
            "Built Gazebo & Isaac Sim environments from CAD → URDF/Xacro, validating TF frames, collision meshes, and sensor placement for sim-to-real consistency.",
            "Integrated multi-robot simulation (mobile base + xArm7 arm) over the OmniGraph ROS 2 bridge, validating Nav2 + MoveIt 2 pick/place–navigation handoff.",
            "Designed, soldered, and integrated a vacuum-gripper tool changer PCB communicating with xArm7 over serial/ROS 2.",
            "Configured LiDAR, IMU, and ultrasonic drivers with sensor fusion; owned electrical wiring/power distribution and tuned SLAM + Nav2 from simulation to physical robot trials.",
          ],
        },
        tags: ["Gazebo", "Isaac Sim", "ROS 2", "Nav2 & MoveIt 2", "xArm7", "PCB & Wiring", "Sensor Fusion"],
      },
    ],
  },

  focus: {
    kicker: { vi: "Định hướng vị trí", en: "Target Roles" },
    title: {
      vi: "3 trụ cột chuyên môn",
      en: "Three engineering tracks",
    },
    subtitle: {
      vi: "Đặt trọng tâm vào nền tảng vật lý, hiệu chuẩn mô hình và kiểm chứng hệ thống — chọn đúng engine (MuJoCo, Gazebo, Blender, Isaac Sim) cho từng bài toán thay vì phụ thuộc một công cụ duy nhất.",
      en: "Grounded in mechanics, model calibration, and verification—selecting the right simulator (MuJoCo, Gazebo, Blender, Isaac Sim) for each problem rather than locking workflows to a single vendor.",
    },
    items: [
      {
        id: "sim-robotics",
        index: "01",
        title: {
          vi: "Simulation Robotics Engineer",
          en: "Simulation Robotics Engineer",
        },
        summary: {
          vi: "Xây dựng mô hình động lực học, bộ truyền động và tiếp xúc chuẩn vật lý đa định dạng (URDF, MJCF, SDF, OpenUSD); hiệu chuẩn System ID và kiểm chứng chuyển giao sim-to-sim / sim-to-real.",
          en: "Build physics-accurate dynamics, actuator, and contact models across URDF, MJCF, SDF, and OpenUSD; calibrate via System ID and validate sim-to-sim / sim-to-real transfer.",
        },
        points: {
          vi: [
            "CAD → SimReady đa định dạng: URDF/Xacro, MJCF (MuJoCo), SDF (Gazebo) và OpenUSD.",
            "Plugin cảm biến ảo (MuJoCo RGB-D), System ID (ma sát, armature, damping, độ trễ) và kiểm chứng tiếp xúc.",
            "Huấn luyện RL / teleop và đối chứng chính sách điều khiển qua nhiều physics solver.",
          ],
          en: [
            "Multi-format CAD-to-SimReady pipelines: URDF/Xacro, MJCF (MuJoCo), SDF (Gazebo), and OpenUSD.",
            "Custom virtual sensors (MuJoCo RGB-D), System ID (friction, armature, damping, lag), and contact tuning.",
            "RL/teleop environments and cross-solver policy evaluation for manipulation and locomotion.",
          ],
        },
        tags: ["MuJoCo", "Gazebo", "Isaac Lab", "URDF / MJCF / USD", "System ID"],
      },
      {
        id: "sim-eng",
        index: "02",
        title: {
          vi: "Simulation Engineer",
          en: "Simulation Engineer",
        },
        summary: {
          vi: "Phát triển nền tảng mô phỏng nội bộ, giao tiếp SIL/HIL, sinh dữ liệu tổng hợp và tự động hóa kiểm thử song song (quét tham số, tiêm lỗi, tái lập sự cố) trong Docker/CI.",
          en: "Architect internal simulation platforms, SIL/HIL interfaces, synthetic data pipelines, and automated parallel verification (parameter sweeps, fault injection, deterministic replay) in Docker/CI.",
        },
        points: {
          vi: [
            "Nền tảng mô phỏng mô-đun tích hợp ROS 2, bộ lập kế hoạch chuyển động bên ngoài và tối ưu tốc độ chạy.",
            "Kiểm thử tự động chất lượng asset, quét tham số & tiêm lỗi cảm biến/khớp (IMU drift, torque derating).",
            "Cổng kiểm duyệt release-gate CI kèm file log MCAP tái lập chính xác mọi ca lỗi.",
          ],
          en: [
            "Modular simulation platforms integrating ROS 2, external motion planners, and runtime optimizations.",
            "Automated asset QA, batch parameter sweeps, and sensor/actuator fault injection (IMU drift, torque derating).",
            "Automated release-gate CI reports with deterministic MCAP failure reproduction.",
          ],
        },
        tags: ["SIL / HIL", "Synthetic Data", "Parallel Sweeps", "Fault Injection", "Docker / CI"],
      },
      {
        id: "digital-twins",
        index: "03",
        title: {
          vi: "Digital Twins",
          en: "Digital Twins",
        },
        summary: {
          vi: "Kết nối hiện trường nhà máy với bản sao số 3D & đa vật lý — từ khảo sát, dựng scene & animation trên Blender (tách lớp MuJoCo physics + Blender render) đến đồng bộ telemetry và bringup thực tế.",
          en: "Bridge physical factory floors with 3D and multiphysics digital twins—from site surveys and Blender environments/animations (MuJoCo physics + Blender rendering) to live telemetry sync and hardware bringup.",
        },
        points: {
          vi: [
            "Khảo sát nhà máy → dựng môi trường & animation Blender → tách lớp MuJoCo/Gazebo physics với Blender render.",
            "Đa vật lý & Virtual Sensing: ước lượng lực tiếp xúc, xung lực va đập, nội lực khớp và tải nhiệt động cơ.",
            "Đồng bộ telemetry thời gian thực (ROS 2 / MQTT / OPC UA) kèm kiểm tra vùng an toàn và Foxglove replay.",
          ],
          en: [
            "Factory survey → Blender environments & animation → decoupled MuJoCo/Gazebo physics with Blender rendering.",
            "Multiphysics & Virtual Sensing: contact forces, impact loads, internal joint wrenches, and motor thermal loading.",
            "Live telemetry sync (ROS 2 / MQTT / OPC UA) with safety-zone checks and Foxglove replay.",
          ],
        },
        tags: ["Blender + MuJoCo", "Factory Surveys", "Multiphysics", "Virtual Sensing", "Foxglove / MCAP"],
      },
    ],
  },

  projects: {
    kicker: { vi: "Dự án & Lộ trình R&D", en: "Projects & R&D Roadmap" },
    title: {
      vi: "Dự án đã triển khai & Lộ trình chuyên sâu",
      en: "Shipped Projects & R&D Roadmap",
    },
    subtitle: {
      vi: "Gồm 3 dự án cá nhân đã hoàn thành (kèm mã nguồn GitHub và video demo thực tế) cùng 4 dự án mã nguồn mở chuyên sâu tôi đang triển khai cho các bài toán đa-simulator, đa vật lý và kiểm thử tự động.",
      en: "Featuring 3 shipped projects with public GitHub repositories and real hardware/sim demo videos, alongside 4 deep-dive open-source roadmap projects covering cross-engine validation, multiphysics, and automated SIL CI.",
    },
    validationLabel: {
      vi: "Kết quả / Tiêu chí kiểm chứng",
      en: "Outcome / Validation target",
    },
    repoLabel: {
      vi: "GitHub",
      en: "GitHub",
    },
    demoLabel: {
      vi: "Xem Video Demo",
      en: "Watch Demo Video",
    },
    items: [
      {
        number: "01",
        group: "shipped",
        tracks: ["sim-robotics", "digital-twins"],
        trackLabels: {
          vi: ["Teleoperation", "Simulation Robotics"],
          en: ["Teleoperation", "Simulation Robotics"],
        },
        status: "completed",
        visual: "teleopBridge",
        title: {
          vi: "Robot Teleoperation với LeRobot SO-101 & Remote Network Bridge",
          en: "Robot Teleoperation with LeRobot SO-101 & Remote Network Bridge",
        },
        summary: {
          vi: "Mở rộng dự án mã nguồn mở LeRobot SO-101 teleop trong Isaac Lab, lắp ráp phần cứng leader arm thật và bổ sung cầu nối mạng độ trễ thấp cho phép điều khiển từ xa qua cloud/VPN.",
          en: "Extended the open-source LeRobot SO-101 teleoperation stack in Isaac Lab—building the physical leader arm hardware and implementing a low-latency remote network bridge over cloud/VPN.",
        },
        deliverables: {
          vi: [
            "Lắp ráp phần cứng cánh tay chủ (leader arm) SO-101 và triển khai đồng bộ teleop vào môi trường mô phỏng.",
            "Phát triển module Remote Leader Server & Client kèm tài liệu triển khai giúp thu thập demonstration giữa hai máy qua mạng/VPN.",
            "Đang tiếp tục mở rộng hướng Imitation Learning và kết hợp RL + IL cho bài toán học thao tác.",
          ],
          en: [
            "Built the physical SO-101 leader arm hardware and deployed real-time teleoperation into simulation.",
            "Implemented a Remote Leader Server & Client bridge with setup guide enabling low-latency demonstration collection across machines over cloud/VPN.",
            "Ongoing exploration into Imitation Learning and combined RL + IL policies for manipulation.",
          ],
        },
        validation: {
          vi: "Đã chạy thực tế leader arm thật điều khiển robot mô phỏng qua cầu nối mạng (có video demo & mã nguồn mở).",
          en: "Verified real physical leader-arm control of simulated robot over network bridge (public repo & YouTube demo).",
        },
        tags: ["ROS 2", "Python", "LeRobot", "SO-101 Hardware", "Remote Bridge"],
        repo: "https://github.com/dtruongthinh2409/lerobot_so101_teleop",
        demo: "https://youtu.be/WMSg0yVE_m4",
      },
      {
        number: "02",
        group: "shipped",
        tracks: ["sim-robotics"],
        trackLabels: {
          vi: ["Simulation Robotics", "Robot Learning"],
          en: ["Simulation Robotics", "Robot Learning"],
        },
        status: "completed",
        visual: "simToSim",
        title: {
          vi: "Franka Panda Manipulation & Reinforcement Learning (Isaac Lab)",
          en: "Franka Panda Manipulation & Reinforcement Learning (Isaac Lab)",
        },
        summary: {
          vi: "Xây dựng và huấn luyện chính sách học tăng cường cho tay máy Franka Emika Panda qua 3 tác vụ tăng dần độ khó (Reach, Lift, Stack), tập trung vào reward shaping, curriculum nhiều giai đoạn và gỡ lỗi ca gắp trượt.",
          en: "Built and trained RL manipulation policies for the Franka Emika Panda across progressive tasks (Reach, Lift, Stack), focusing on custom reward shaping, multi-stage curriculum learning, and debugging grasp failures.",
        },
        deliverables: {
          vi: [
            "Thiết kế môi trường MDP mô-đun cho 3 tác vụ Reach, Lift và Stack với hàm thưởng tùy chỉnh và curriculum theo từng giai đoạn.",
            "Huấn luyện bằng SKRL PPO trên GPU song song, tinh chỉnh siêu tham số và theo dõi hội tụ qua TensorBoard.",
            "Phân tích lỗi tiếp xúc/gắp trượt, điều chỉnh không gian quan sát và bổ sung ràng buộc tăng độ ổn định; đang mở rộng đối chứng sim-to-sim sang MuJoCo.",
          ],
          en: [
            "Designed modular MDP environments for Reach, Lift, and Stack with custom reward shaping and multi-stage curriculum.",
            "Trained GPU-parallel SKRL PPO policies with hyperparameter tuning and real-time TensorBoard diagnostics.",
            "Debugged grasp/contact failure modes via observation/reward refinements; expanding next into MuJoCo sim-to-sim correlation.",
          ],
        },
        validation: {
          vi: "Hoàn thành cả 3 tác vụ Reach, Lift, Stack kèm checkpoint và GIF demo trên GitHub.",
          en: "Completed Reach, Lift, and Stack tasks with saved checkpoints and rollout demos on GitHub.",
        },
        tags: ["Isaac Lab", "Isaac Sim", "SKRL PPO", "PyTorch", "Python", "RL"],
        repo: "https://github.com/dtruongthinh2409/franka_isaaclab",
        demo: "",
      },
      {
        number: "03",
        group: "shipped",
        tracks: ["sim-robotics", "sim-eng"],
        trackLabels: {
          vi: ["Mobile Robotics", "Gazebo & Real Hardware"],
          en: ["Mobile Robotics", "Gazebo & Real Hardware"],
        },
        status: "completed",
        visual: "lidarNav",
        title: {
          vi: "Robot tự hành trong nhà sử dụng LiDAR (Khóa luận Tốt nghiệp · Loại Giỏi)",
          en: "Autonomous Indoor LiDAR Navigation Robot (Bachelor's Thesis · Grade: Good)",
        },
        summary: {
          vi: "Thiết kế, mô phỏng trên Gazebo/RViz và triển khai thực tế robot di động tự hành trong nhà với SLAM thời gian thực, định vị và tránh vật cản động trên phần cứng nhúng (Jetson Nano + Arduino).",
          en: "Designed, simulated in Gazebo/RViz, and deployed a fully autonomous indoor mobile robot featuring real-time SLAM, localization, and dynamic obstacle avoidance on embedded hardware (Jetson Nano + Arduino).",
        },
        deliverables: {
          vi: [
            "Xây dựng trọn vẹn stack điều hướng ROS gồm bản đồ hóa SLAM, định vị AMCL và lập kế hoạch đường đi tránh vật cản động.",
            "Tích hợp phần cứng nhúng Jetson Nano + Arduino qua giao tiếp serial điều khiển động cơ, đọc encoder và dữ liệu LiDAR.",
            "Tinh chỉnh tham số điều khiển trên Gazebo/RViz trước khi kiểm chứng chạy tự hành ngoài môi trường trong nhà thực tế.",
          ],
          en: [
            "Built a complete ROS navigation stack with real-time SLAM, localization, and dynamic obstacle-avoidance path planning.",
            "Integrated Jetson Nano and Arduino over serial communication for closed-loop motor control and LiDAR acquisition.",
            "Tuned planner and costmap parameters in Gazebo/RViz simulation and validated on the physical robot indoors.",
          ],
        },
        validation: {
          vi: "Bảo vệ Khóa luận Tốt nghiệp xếp loại Giỏi (09/2023 – 03/2024), chạy tự hành thành công trên robot thật (có video demo).",
          en: "Graduated Bachelor's Thesis with Grade: Good (Sep 2023 – Mar 2024); validated autonomous indoor runs on physical hardware.",
        },
        tags: ["ROS", "Gazebo", "RViz", "Jetson Nano", "Arduino", "LiDAR", "Python / C++"],
        repo: "",
        demo: "https://youtu.be/JIwFT4xEXgg",
      },
      {
        number: "04",
        group: "roadmap",
        tracks: ["sim-robotics", "sim-eng"],
        trackLabels: {
          vi: ["Simulation Robotics", "Simulation Engineering"],
          en: ["Simulation Robotics", "Simulation Engineering"],
        },
        status: "planned",
        visual: "cadPipeline",
        title: {
          vi: "Multi-Simulator CAD-to-SimReady & Cross-Engine Validation (URDF · MJCF · SDF · OpenUSD)",
          en: "Multi-Simulator CAD-to-SimReady & Cross-Engine Validation (URDF · MJCF · SDF · OpenUSD)",
        },
        summary: {
          vi: "Mã nguồn hóa kinh nghiệm chuyển CAD sang SimReady thành pipeline 1 nguồn xuất đồng thời 4 định dạng (URDF, MJCF, SDF, OpenUSD) kèm CLI pytest kiểm tra quán tính, tự va chạm và đối chứng đáp ứng khớp giữa MuJoCo, Gazebo và PhysX.",
          en: "Open-sourcing a single-source CAD-to-SimReady pipeline exporting validated robot models to URDF, MJCF, SDF, and OpenUSD, backed by a pytest validator verifying inertia, self-collisions, and cross-engine step-response parity.",
        },
        deliverables: {
          vi: [
            "Xử lý CAD-to-Sim bằng Blender (bpy): làm sạch mesh, vật liệu PBR, convex collision proxy và chuẩn hóa cây khớp.",
            "Xuất đồng bộ 4 định dạng SimReady: URDF/Xacro, MJCF (MuJoCo), SDF (Gazebo) và OpenUSD phân lớp.",
            "CLI pytest kiểm tra ma trận quán tính, tự va chạm ở tư thế nghỉ và đối chứng sai số động lực học giữa 3 engine.",
          ],
          en: [
            "Automated Blender (bpy) CAD prep: mesh cleanup, PBR materials, convex collision decomposition, and kinematic alignment.",
            "Unified export to URDF/Xacro, MJCF (MuJoCo), SDF (Gazebo), and layered OpenUSD.",
            "Automated pytest suite verifying PD inertia tensors, rest-pose collisions, and dynamics parity across 3 engines.",
          ],
        },
        validation: {
          vi: "Mục tiêu: 100% asset vượt qua validator cho cả 4 định dạng; sai lệch khớp tĩnh < 0.5° giữa MuJoCo, Gazebo và PhysX.",
          en: "Target: 100% pass rate across all 4 format validators; steady-state joint error < 0.5° across MuJoCo, Gazebo, and PhysX.",
        },
        tags: ["CAD → Sim", "Blender (bpy)", "URDF", "MJCF", "SDF", "OpenUSD", "pytest"],
        repo: "",
        demo: "",
      },
      {
        number: "05",
        group: "roadmap",
        tracks: ["digital-twins", "sim-robotics"],
        trackLabels: {
          vi: ["Digital Twins", "Simulation Robotics"],
          en: ["Digital Twins", "Simulation Robotics"],
        },
        status: "planned",
        visual: "multiphysics",
        title: {
          vi: "Multiphysics Actuator & Virtual Sensing Digital Twin (Mechanical · Electrical · Thermal)",
          en: "Multiphysics Actuator & Virtual Sensing Digital Twin (Mechanical · Electrical · Thermal)",
        },
        summary: {
          vi: "Thư viện đa vật lý cơ – điện – nhiệt cho khớp truyền động robot trên MuJoCo (Python/C++) kết hợp Virtual Sensing ước lượng lực tiếp xúc, xung lực va đập, nội lực khớp và biên nhiệt phục vụ đánh giá độ bền.",
          en: "A MuJoCo-based coupled mechanical–electrical–thermal actuator module (Python/C++) paired with Virtual Sensing estimators for contact forces, impact peaks, internal joint wrenches, and thermal durability.",
        },
        deliverables: {
          vi: [
            "Mô hình khớp truyền động đa vật lý: đường đặc tính mô-men–tốc độ, giới hạn dòng/áp (V = IR + Ke·ω), tổn hao đồng/sắt và phương trình nhiệt kèm thermal derating.",
            "Virtual Sensing ước lượng xung lực va chạm (impact peak), nội lực khớp (internal wrench), mô-men RMS và công suất tiêu thụ.",
            "Báo cáo độ bền tự động nhận diện khớp quá nhiệt và biên vận hành an toàn dưới tải nặng / phục hồi cân bằng.",
          ],
          en: [
            "Coupled actuator physics: torque–speed envelope, voltage/current limits (V = IR + Ke·ω), copper/core losses, and lumped thermal ODE with thermal derating.",
            "Virtual Sensing for foot/end-effector impact peaks, internal joint wrenches, RMS torque, and electrical power draw.",
            "Automated durability report identifying thermal bottlenecks and safe operating duration under heavy loads.",
          ],
        },
        validation: {
          vi: "Mục tiêu: đồ thị định lượng nhiệt độ cuộn dây, dòng điện đỉnh, xung lực va đập và ngưỡng suy giảm mô-men do nhiệt.",
          en: "Target: quantitative winding temperature curves, peak current envelopes, impact spikes, and thermal-derating thresholds.",
        },
        tags: ["Multiphysics", "Electrical & Thermal", "Virtual Sensing", "Durability", "MuJoCo", "Python / C++"],
        repo: "",
        demo: "",
      },
      {
        number: "06",
        group: "roadmap",
        tracks: ["sim-eng", "sim-robotics"],
        trackLabels: {
          vi: ["Simulation Engineering", "Simulation Robotics"],
          en: ["Simulation Engineering", "Simulation Robotics"],
        },
        status: "planned",
        visual: "faultHeatmap",
        title: {
          vi: "Parallel Robustness, Fault-Injection & Release-Gate SIL CI (MuJoCo · Gazebo)",
          en: "Parallel Robustness, Fault-Injection & Release-Gate SIL CI (MuJoCo · Gazebo)",
        },
        summary: {
          vi: "Nền tảng kiểm thử mô phỏng song song chạy nhẹ trong Docker / GitHub Actions với MuJoCo & Gazebo: quét hàng trăm tổ hợp tham số, tiêm lỗi cảm biến/khớp và tự động chặn regression kèm tái lập sự cố từ MCAP.",
          en: "A lightweight Docker / GitHub Actions parallel simulation CI suite (MuJoCo & Gazebo) running parameter sweeps, sensor/actuator fault injection, pass/fail release gating, and deterministic MCAP failure replays.",
        },
        deliverables: {
          vi: [
            "Runner headless song song quét khối lượng tải, ma sát sàn, độ dốc và xung lực đẩy ngoại lai.",
            "Module Fault Injection: nhiễu/trôi IMU, trễ encoder, mất gói và suy giảm 30–50% mô-men khớp bất kỳ.",
            "Báo cáo Release-Gate CI (HTML/JSON + heatmap vùng lỗi) kèm file MCAP + seed tái lập 100% ca lỗi bằng 1 lệnh.",
          ],
          en: [
            "Headless parallel runner sweeping payload mass, floor friction, slope, and external push disturbances.",
            "Fault-Injection suite covering IMU bias/drift, encoder lag, packet loss, and 30–50% joint torque derating.",
            "Release-Gate CI dashboard (HTML/JSON + robustness heatmaps) exporting MCAP logs and seeds for 1-command replay.",
          ],
        },
        validation: {
          vi: "Mục tiêu: tự động chạy > 200 kịch bản trong CI; ngưỡng pass/fail rõ ràng và tái lập 100% ca lỗi từ seed + MCAP.",
          en: "Target: 200+ automated CI sweep and fault trials with strict pass/fail gating and bit-accurate MCAP replay.",
        },
        tags: ["Parallel Simulation", "Fault Injection", "MuJoCo", "Gazebo", "SIL CI", "MCAP / Docker"],
        repo: "",
        demo: "",
      },
      {
        number: "07",
        group: "roadmap",
        tracks: ["digital-twins", "sim-eng"],
        trackLabels: {
          vi: ["Digital Twins", "Simulation Engineering"],
          en: ["Digital Twins", "Simulation Engineering"],
        },
        status: "planned",
        visual: "blenderMujoco",
        title: {
          vi: "Factory Digital Twin: MuJoCo Physics + Blender Rendering & Live Telemetry",
          en: "Factory Digital Twin: MuJoCo Physics + Blender Rendering & Live Telemetry",
        },
        summary: {
          vi: "Đóng gói quy trình tách lớp MuJoCo (physics) + Blender (rendering & animation) thành bộ mã nguồn mở: dựng scene nhà máy trên Blender, chạy vật lý trên MuJoCo/Gazebo, đồng bộ ROS 2/MQTT và tua lại sự cố trên Foxglove.",
          en: "Open-sourcing a decoupled factory digital twin: Blender environments and animations paired with MuJoCo/Gazebo physics worlds, a bpy rendering bridge, live ROS 2 / MQTT telemetry sync, and Foxglove replay.",
        },
        deliverables: {
          vi: [
            "Dựng môi trường nhà máy, ánh sáng PBR và animation dây chuyền trên Blender; tự động xuất scene vật lý sang MJCF / SDF.",
            "Cầu MuJoCo → Blender (bpy) render video demo Eevee/Cycles 60 FPS và xuất ảnh RGB/depth/segmentation từ quỹ đạo vật lý.",
            "Đồng bộ telemetry thời gian thực (ROS 2 / MQTT / OPC UA), kiểm tra vùng an toàn, cycle time và ghi log MCAP.",
          ],
          en: [
            "Author factory environments, PBR lighting, and line animations in Blender with automated MJCF / SDF physics export.",
            "MuJoCo → Blender (bpy) bridge rendering 60 FPS Eevee/Cycles demos and annotated RGB/depth/segmentation frames.",
            "Time-synchronized ROS 2 / MQTT / OPC UA telemetry sync with safety-zone alerts, cycle-time metrics, and Foxglove replay.",
          ],
        },
        validation: {
          vi: "Mục tiêu: đồng bộ pose 1:1 giữa MuJoCo & Blender ở 60 FPS; độ trễ telemetry < 50 ms và phát lại 100% từ MCAP.",
          en: "Target: 1:1 pose sync between MuJoCo and Blender at 60 FPS; < 50 ms telemetry latency and bit-accurate MCAP replay.",
        },
        tags: ["Blender (bpy / Cycles)", "MuJoCo Physics", "Gazebo SDF", "ROS 2", "MQTT / OPC UA", "Foxglove"],
        repo: "",
        demo: "",
      },
    ],
  },

  education: {
    kicker: { vi: "Học vấn", en: "Education" },
    title: { vi: "Đào tạo & Nền tảng kỹ thuật", en: "Education" },
    items: [
      {
        school: {
          vi: "Đại học Tôn Đức Thắng",
          en: "Ton Duc Thang University",
        },
        degree: {
          vi: "Kỹ sư Kỹ thuật Điện tử – Viễn thông",
          en: "Bachelor of Engineering — Electronics & Telecommunications",
        },
        dates: { vi: "09/2019 — 03/2024", en: "Sep 2019 — Mar 2024" },
        gpa: "GPA: 8.07 / 10",
        detail: {
          vi: "Khóa luận Tốt nghiệp xếp loại Giỏi: Robot tự hành trong nhà sử dụng LiDAR (ROS, SLAM, Gazebo/RViz, Jetson Nano, Arduino).",
          en: "Bachelor's Thesis (Grade: Good): Autonomous Indoor LiDAR Navigation Robot (ROS, SLAM, Gazebo/RViz, Jetson Nano, Arduino).",
        },
        courses: {
          vi: ["Hệ thống điều khiển", "Hệ thống nhúng", "Robotics", "Thị giác máy tính"],
          en: ["Control Systems", "Embedded Systems", "Robotics", "Computer Vision"],
        },
      },
    ],
  },

  skills: {
    kicker: { vi: "Hệ sinh thái kỹ thuật", en: "Technical Stack" },
    title: {
      vi: "Kỹ năng chuyên môn & công cụ",
      en: "Technical Skills & Toolchain",
    },
    groups: [
      {
        title: { vi: "Mô phỏng & Digital Twins", en: "Simulation & Digital Twins" },
        items: ["MuJoCo (MJCF)", "Gazebo (SDF)", "Isaac Sim / Isaac Lab (OpenUSD)", "URDF / Xacro", "SIL Testing"],
      },
      {
        title: { vi: "Cảnh 3D, Assets & CAD", en: "3D Scenes, Assets & CAD" },
        items: ["Blender (PBR, Lighting, Animation, bpy)", "FreeCAD", "Sim-Ready Assets", "Physics & Collision Setup"],
      },
      {
        title: { vi: "Robotics & Tự hành", en: "Robotics & Autonomy" },
        items: ["ROS / ROS 2 (OmniGraph Bridge, TF)", "SLAM", "Nav2", "MoveIt 2", "Sensor Fusion", "RViz / RViz2"],
      },
      {
        title: { vi: "Cảm biến ảo, AI & Dữ liệu", en: "Sensor Sim, AI & Data" },
        items: ["MuJoCo RGB-D Sensor Plugin", "Synthetic Data Generation", "RL (PPO / SKRL)", "PyTorch"],
      },
      {
        title: { vi: "Lập trình & Hạ tầng", en: "Programming & Infrastructure" },
        items: ["Python", "C / C++", "Linux (Ubuntu)", "Git", "Docker", "pytest / CI"],
      },
      {
        title: { vi: "Phần cứng & Hiện trường", en: "Hardware & Field Engineering" },
        items: ["Mobile Robots & Manipulators", "LiDAR (2D/3D) & IMU", "Embedded / PCB", "System Bringup", "Factory Surveys"],
      },
    ],
  },

  contact: {
    kicker: { vi: "Liên hệ", en: "Contact" },
    title: { vi: "Kết nối & trao đổi", en: "Get in touch" },
    body: {
      vi: "Mở cho các cơ hội và trao đổi kỹ thuật về Simulation Robotics Engineer, Simulation Engineer và Digital Twins.",
      en: "Open to opportunities and technical conversations around Simulation Robotics Engineering, Simulation Engineering, and Digital Twins.",
    },
  },
};
