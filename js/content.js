/**
 * All site content (Vietnamese + English) lives in this file.
 * - Update `experience.items[0].org` and `dates` whenever you want to add your company name.
 * - As you complete each flagship project, update:
 *     status: "planned" -> "in_progress" -> "completed"
 *     repo: "https://github.com/dtruongthinh2409/<repo-name>"
 *     validation: replace target metrics with measured results
 */
window.SITE = {
  name: "thinhdt",
  heroImage: "", // Optional: e.g. "assets/hero-blender-render.webp"
  email: "",
  linkedin: "",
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
    projects: { vi: "Xem 5 dự án trọng tâm", en: "Explore flagship projects" },
    github: { vi: "GitHub", en: "GitHub" },
  },

  nav: [
    { id: "experience", vi: "Kinh nghiệm", en: "Experience" },
    { id: "focus", vi: "Chuyên môn", en: "Focus" },
    { id: "projects", vi: "Dự án", en: "Projects" },
    { id: "skills", vi: "Kỹ năng", en: "Skills" },
    { id: "contact", vi: "Liên hệ", en: "Contact" },
  ],

  statusLabels: {
    completed: { vi: "Hoàn thành", en: "Completed" },
    in_progress: { vi: "Đang triển khai", en: "In Progress" },
    planned: { vi: "Kế hoạch", en: "Roadmap" },
  },

  trackFilters: [
    { id: "all", vi: "Tất cả (5)", en: "All (5)" },
    { id: "sim-robotics", vi: "Simulation Robotics", en: "Simulation Robotics" },
    { id: "sim-eng", vi: "Simulation Engineering", en: "Simulation Engineering" },
    { id: "digital-twins", vi: "Digital Twins", en: "Digital Twins" },
  ],

  experience: {
    kicker: { vi: "Kinh nghiệm thực tế", en: "Current Experience" },
    title: {
      vi: "Công việc mô phỏng & Digital Twins",
      en: "Production Simulation & Digital Twins",
    },
    items: [
      {
        org: {
          vi: "Mô phỏng Robot & Bản sao số Nhà máy",
          en: "Robotics Simulation & Factory Digital Twins",
        },
        role: {
          vi: "Simulation Robotics & Asset Engineer",
          en: "Simulation Robotics & Asset Engineer",
        },
        dates: { vi: "Hiện tại", en: "Present" },
        summary: {
          vi: "Phụ trách khâu chuẩn hóa tài sản mô phỏng (SimReady assets), dựng môi trường & scene demo nhà máy đa simulator, làm cầu nối từ hiện trường thực tế sang nền tảng kiểm thử cho đội thuật toán.",
          en: "Own SimReady robot and environment assets, factory demo scenes, and multi-simulator packaging—bridging physical factory sites with test-ready simulation environments for algorithm teams.",
        },
        highlights: [
          {
            title: {
              vi: "CAD → SimReady Assets đa định dạng (URDF · MJCF · SDF · OpenUSD)",
              en: "Multi-Format CAD-to-SimReady Asset Pipeline",
            },
            body: {
              vi: "Chuyển đổi mô hình CAD cơ khí thành tài sản robot và đồ gá chuẩn vật lý, vận hành ổn định trên nhiều physics engine tùy yêu cầu R&D và triển khai.",
              en: "Convert raw mechanical CAD assemblies into lightweight, physics-consistent robot and fixture assets across target physics engines.",
            },
            points: {
              vi: [
                "Xây dựng và chuẩn hóa mô tả robot cho URDF/Xacro (ROS 2), MJCF (MuJoCo), SDF (Gazebo) và OpenUSD.",
                "Dùng Blender tối ưu mesh hiển thị, dựng vật liệu PBR và tạo collision proxy (convex decomposition); gán khối lượng, tensor quán tính, chuỗi khớp và giới hạn chuyển động.",
                "Kiểm tra độ ổn định tiếp xúc, tự va chạm ở tư thế gốc và đáp ứng truyền động khớp trước khi bàn giao nội bộ.",
              ],
              en: [
                "Author and standardize robot descriptions across URDF/Xacro (ROS 2), MJCF (MuJoCo), SDF (Gazebo), and OpenUSD.",
                "Use Blender for visual mesh cleanup, PBR materials, and convex collision proxies; configure mass/inertia tensors, kinematic trees, and joint limits.",
                "Verify contact stability, rest-pose self-collisions, and joint drive response before releasing assets internally.",
              ],
            },
            tags: ["CAD → Sim", "Blender", "URDF / Xacro", "MJCF (MuJoCo)", "SDF (Gazebo)", "OpenUSD"],
          },
          {
            title: {
              vi: "Khảo sát nhà máy → Dựng Scene & Animation (Blender + MuJoCo) → Bàn giao thuật toán",
              en: "Factory Survey → Blender + MuJoCo Demo Scenes → Algorithm Handoff",
            },
            body: {
              vi: "Trực tiếp đi khảo sát hiện trường nhà máy, chuyển hóa mặt bằng và quy trình vận hành thành môi trường & animation demo trực quan, tách rõ lớp mô phỏng vật lý và lớp dựng hình.",
              en: "Conduct on-site factory surveys, translate floor layouts and workflows into high-impact demo scenes and animations, cleanly decoupling physics simulation from photorealistic rendering.",
            },
            points: {
              vi: [
                "Khảo sát mặt bằng, dây chuyền và ràng buộc vận hành tại nhà máy để lên ý tưởng kịch bản và dựng trọn vẹn môi trường 3D, ánh sáng và animation demo trên Blender.",
                "Triển khai kiến trúc tách lớp: dùng MuJoCo làm physics engine tính động lực học/tiếp xúc chính xác, đồng bộ trạng thái sang Blender làm rendering engine để xuất hình ảnh/video demo chất lượng cao.",
                "Đóng gói môi trường vật lý gọn nhẹ, tài sản và giao diện ROS 2 chuẩn hóa để bàn giao cho đội thuật toán (navigation, manipulation, perception, RL) tích hợp và đánh giá.",
              ],
              en: [
                "Survey factory layouts and operational constraints on site to concept scenarios and build complete 3D environments, industrial lighting, and workflow animations in Blender.",
                "Run a decoupled physics-rendering pipeline: MuJoCo as the physics engine for accurate dynamics and contacts, synced into Blender as the rendering engine for photorealistic factory demos.",
                "Package lightweight physics worlds, assets, and standardized ROS 2 interfaces for handoff to navigation, manipulation, perception, and RL teams.",
              ],
            },
            tags: ["Blender (Render & Anim)", "MuJoCo Physics", "Factory Survey", "Digital Twins", "Algorithm Handoff"],
          },
        ],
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
      vi: "Đặt trọng tâm vào nền tảng vật lý, hiệu chuẩn mô hình và kiểm chứng hệ thống — chọn đúng engine (MuJoCo, Gazebo, Isaac Sim) cho từng bài toán thay vì phụ thuộc một công cụ duy nhất.",
      en: "Grounded in mechanics, model calibration, and verification—selecting the right simulator (MuJoCo, Gazebo, Isaac Sim) for each engineering problem rather than tying workflows to a single vendor.",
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
          vi: "Xây dựng mô hình động lực học, bộ truyền động và tiếp xúc chính xác cho robot khớp nối/humanoid; thực hiện System Identification và đối chứng sim-to-sim để thu hẹp khoảng cách với phần cứng thật.",
          en: "Model accurate rigid-body dynamics, actuators, and contact physics for articulated and humanoid robots; apply System Identification and sim-to-sim correlation to close the gap to hardware.",
        },
        points: {
          vi: [
            "Chuẩn hóa robot đa định dạng từ CAD: URDF/Xacro, MJCF (MuJoCo), SDF (Gazebo) và OpenUSD.",
            "System ID: ước lượng ma sát, quán tính phản ánh (armature), độ trễ truyền động và giảm chấn khớp.",
            "Kiểm chứng chuyển giao chính sách & bộ điều khiển qua nhiều solver cho manipulation và balance recovery.",
          ],
          en: [
            "Multi-format robot authoring from CAD: URDF/Xacro, MJCF (MuJoCo), SDF (Gazebo), and OpenUSD.",
            "System ID for contact friction, reflected inertia (armature), actuator delay, and joint damping.",
            "Cross-solver validation of manipulation, locomotion, and balance-recovery controllers.",
          ],
        },
        tags: ["Dynamics & Contact", "System ID", "MuJoCo", "Gazebo", "Actuator Modeling"],
      },
      {
        id: "sim-eng",
        index: "02",
        title: {
          vi: "Simulation Engineer",
          en: "Simulation Engineer",
        },
        summary: {
          vi: "Thiết kế hạ tầng mô phỏng song song, tái lập được (deterministic) phục vụ kiểm thử độ bền vững: quét tham số, tiêm lỗi cảm biến/khớp, tái lập sự cố và cổng kiểm duyệt SIL/HIL trong CI/CD.",
          en: "Build deterministic, scalable simulation infrastructure for robustness verification: parameter sweeps, sensor/actuator fault injection, failure reproduction, and automated SIL/HIL release gating.",
        },
        points: {
          vi: [
            "Kiểm thử tự động chất lượng asset (mass/inertia, collision proxy, ổn định timestep) và đối chứng sai số giữa các engine.",
            "Chạy quét tham số hàng loạt & tiêm lỗi (nhiễu/trôi IMU, trễ encoder, mất gói, suy giảm mô-men, lực đẩy ngoại lai).",
            "Tự động xuất báo cáo pass/fail, bản đồ vùng lỗi và file log MCAP để tái lập 100% ca lỗi bằng 1 lệnh.",
          ],
          en: [
            "Automated asset QA (mass/inertia, convex colliders, timestep stability) and cross-engine accuracy checks.",
            "Batch parameter sweeps and fault injection (IMU drift, encoder lag, packet loss, torque derating, external pushes).",
            "Automated pass/fail release reports, failure heatmaps, and one-command deterministic MCAP replays.",
          ],
        },
        tags: ["Parallel Sweeps", "Fault Injection", "SIL / HIL CI", "Failure Replay", "Docker"],
      },
      {
        id: "digital-twins",
        index: "03",
        title: {
          vi: "Digital Twins",
          en: "Digital Twins",
        },
        summary: {
          vi: "Phát triển bản sao số ở cả 2 cấp độ: bản sao số đa vật lý cấp robot (cơ – điện – nhiệt – cảm biến ảo đo lực & độ bền) và bản sao số cấp nhà máy đồng bộ telemetry thời gian thực.",
          en: "Develop digital twins at two levels: multiphysics robot twins (mechanical, electrical, thermal, virtual load sensing) and factory/workcell twins synchronized with live operational telemetry.",
        },
        points: {
          vi: [
            "Đa vật lý & Virtual Sensing: ước lượng lực tiếp xúc, xung lực va đập, nội lực khớp và tải nhiệt động cơ cho bài toán độ bền.",
            "Khảo sát nhà máy → dựng môi trường & animation trên Blender → tách lớp MuJoCo/Gazebo làm physics engine và Blender làm rendering engine.",
            "Đồng bộ telemetry độ trễ thấp (ROS 2 / MQTT / OPC UA) kèm kiểm tra vùng an toàn, cycle time và Foxglove replay.",
          ],
          en: [
            "Multiphysics & Virtual Sensing: estimate contact forces, impact loads, internal joint wrenches, and motor heating for durability.",
            "Site survey → factory environments & animation in Blender → decoupled MuJoCo/Gazebo physics with Blender rendering.",
            "Low-latency telemetry sync (ROS 2 / MQTT / OPC UA) with safety-zone checks, cycle-time analytics, and Foxglove replay.",
          ],
        },
        tags: ["Multiphysics", "Virtual Sensing", "Blender + MuJoCo", "MQTT / OPC UA", "MCAP / Foxglove"],
      },
    ],
  },

  projects: {
    kicker: { vi: "Lộ trình dự án trọng tâm", en: "Flagship Project Roadmap" },
    title: {
      vi: "5 dự án công khai đang xây dựng",
      en: "Five public portfolio projects in progress",
    },
    subtitle: {
      vi: "Vì các scene nhà máy ở công ty là tài sản nội bộ, tôi xây dựng 5 dự án mã nguồn mở này tập trung vào những năng lực cốt lõi nhất của kỹ sư mô phỏng & Digital Twins: đa định dạng CAD-to-Sim, đa vật lý cơ–điện–nhiệt & virtual sensing, System ID & sim-to-sim, kiểm thử song song/tiêm lỗi CI và bản sao số nhà máy đồng bộ telemetry.",
      en: "Because production factory scenes are proprietary, I am building these 5 open-source projects around core simulation and digital twin fundamentals: multi-format CAD-to-Sim, coupled mechanical–electrical–thermal multiphysics & virtual sensing, System ID & sim-to-sim correlation, parallel fault-injection CI, and live-telemetry factory twins.",
    },
    deliverablesLabel: {
      vi: "Hạng mục kỹ thuật & đầu ra",
      en: "Architecture & deliverables",
    },
    validationLabel: {
      vi: "Tiêu chí kiểm chứng",
      en: "Validation target",
    },
    repoLabel: {
      vi: "Xem mã nguồn",
      en: "View repository",
    },
    baselineRepoLabel: {
      vi: "Mã nguồn nền tảng hiện tại",
      en: "Current baseline repo",
    },
    items: [
      {
        number: "01",
        tracks: ["sim-robotics", "sim-eng"],
        trackLabels: {
          vi: ["Simulation Robotics", "Simulation Engineering"],
          en: ["Simulation Robotics", "Simulation Engineering"],
        },
        status: "planned",
        title: {
          vi: "Multi-Simulator CAD-to-SimReady & Cross-Engine Validation (URDF · MJCF · SDF · OpenUSD)",
          en: "Multi-Simulator CAD-to-SimReady & Cross-Engine Validation (URDF · MJCF · SDF · OpenUSD)",
        },
        summary: {
          vi: "Pipeline từ 1 nguồn CAD/mô tả gốc xuất đồng thời 4 định dạng chuẩn SimReady cho robot khớp nối (arm & humanoid mở) trên URDF, MJCF (MuJoCo), SDF (Gazebo) và OpenUSD, kèm CLI kiểm thử tự động xác thực đồng nhất vật lý giữa các engine.",
          en: "A single-source CAD-to-SimReady pipeline exporting validated manipulator and open humanoid models to URDF, MJCF (MuJoCo), SDF (Gazebo), and OpenUSD, backed by an automated cross-engine physics parity suite.",
        },
        deliverables: {
          vi: [
            "Xử lý CAD-to-Sim bằng Blender (bpy): làm sạch mesh hiển thị, dựng vật liệu PBR, tạo convex collision proxy, tính khối lượng & tensor quán tính và chuẩn hóa hệ trục tọa độ.",
            "Xuất đồng bộ 4 định dạng chuẩn: URDF/Xacro (ROS 2), MJCF (MuJoCo), SDF (Gazebo) và OpenUSD phân lớp (geometry, physics, materials, sensors).",
            "Bộ kiểm thử tự động (pytest): phát hiện tensor quán tính không xác định dương, tự va chạm ở tư thế nghỉ, sai lệch giới hạn khớp và so sánh step-response + rơi tiếp xúc giữa MuJoCo, Gazebo và PhysX.",
          ],
          en: [
            "CAD-to-Sim processing via Blender (bpy): visual mesh cleanup, PBR materials, convex collision decomposition, mass/inertia computation, and kinematic frame alignment.",
            "Unified export to 4 targets: URDF/Xacro (ROS 2), MJCF (MuJoCo), SDF (Gazebo), and layered OpenUSD (geometry, physics, materials, sensors).",
            "Automated pytest suite flagging non-PD inertia tensors, rest-pose self-collisions, joint limit mismatches, and step-response/contact drift across MuJoCo, Gazebo, and PhysX.",
          ],
        },
        validation: {
          vi: "100% asset vượt qua validator cho cả 4 định dạng; sai số khớp tĩnh < 0.5° cùng biểu đồ so sánh sai lệch động lực học và Real-Time Factor giữa 3 physics engine.",
          en: "100% pass rate across all 4 format validators; steady-state joint tracking error < 0.5° with quantitative dynamics and Real-Time Factor comparisons across 3 engines.",
        },
        tags: ["CAD → Sim", "URDF / Xacro", "MJCF (MuJoCo)", "SDF (Gazebo)", "OpenUSD", "pytest"],
        repo: "",
      },
      {
        number: "02",
        tracks: ["digital-twins", "sim-robotics"],
        trackLabels: {
          vi: ["Digital Twins", "Simulation Robotics"],
          en: ["Digital Twins", "Simulation Robotics"],
        },
        status: "planned",
        title: {
          vi: "Multiphysics Actuator & Virtual Sensing Digital Twin (Mechanical · Electrical · Thermal)",
          en: "Multiphysics Actuator & Virtual Sensing Digital Twin (Mechanical · Electrical · Thermal)",
        },
        summary: {
          vi: "Xây dựng module đa vật lý ghép nối cơ – điện – nhiệt cho khớp truyền động robot trên MuJoCo (Python/C++), kết hợp bộ cảm biến ảo (Virtual Sensing) ước lượng lực tiếp xúc, xung lực va đập, nội lực khớp và biên nhiệt phục vụ kiểm chứng độ bền (durability).",
          en: "A MuJoCo-based coupled mechanical–electrical–thermal actuator library (Python/C++) paired with a Virtual Sensing pipeline estimating contact forces, impact loads, internal joint wrenches, and thermal margins for durability validation.",
        },
        deliverables: {
          vi: [
            "Mô hình truyền động đa vật lý: đường đặc tính mô-men–tốc độ, giới hạn dòng/áp động cơ (V = IR + Ke·ω), tổn hao đồng/sắt, ma sát hộp số và phương trình nhiệt bậc 1–2 kèm cơ chế tự động giảm mô-men khi quá nhiệt (thermal derating).",
            "Bộ Virtual Sensing ước lượng các đại lượng khó gắn cảm biến thật: xung lực tiếp đất/va chạm (impact peak), nội lực phản tác dụng tại khớp (internal joint wrench), mô-men RMS và công suất điện tiêu thụ.",
            "Báo cáo độ bền & độ tin cậy tự động (durability report): nhận diện khớp nóng nhất, chu kỳ quá tải và thời gian vận hành an toàn qua các bài test đi bộ, nâng tải nặng và phục hồi cân bằng.",
          ],
          en: [
            "Coupled actuator model: torque–speed envelope, voltage/current saturation (V = IR + Ke·ω), copper/core losses, gearbox friction, and lumped thermal ODE with automatic thermal torque derating.",
            "Virtual Sensing estimators for hard-to-instrument signals: foot/end-effector impact peaks, internal joint reaction wrenches, RMS torque, and electrical power draw.",
            "Automated durability & reliability report highlighting hottest actuators, overload duty cycles, and safe operating duration across locomotion, heavy-lift, and push-recovery runs.",
          ],
        },
        validation: {
          vi: "Đồ thị định lượng nhiệt độ cuộn dây/vỏ khớp, dòng điện đỉnh, xung lực va đập và ngưỡng suy giảm mô-men do nhiệt trong kịch bản vận hành liên tục.",
          en: "Quantitative winding/housing temperature trajectories, peak current envelopes, impact force spikes, and thermal-derating thresholds under sustained load profiles.",
        },
        tags: ["Multiphysics", "Electrical & Thermal", "Virtual Sensing", "Durability", "MuJoCo", "Python / C++"],
        repo: "",
      },
      {
        number: "03",
        tracks: ["sim-robotics"],
        trackLabels: {
          vi: ["Simulation Robotics"],
          en: ["Simulation Robotics"],
        },
        status: "in_progress",
        title: {
          vi: "System ID & Cross-Engine Sim-to-Sim Benchmark (MuJoCo ↔ Isaac Lab)",
          en: "System ID & Cross-Engine Sim-to-Sim Benchmark (MuJoCo ↔ Isaac Lab)",
        },
        summary: {
          vi: "Phát triển từ nền tảng thao tác Franka (franka_isaaclab) kết hợp System Identification để hiệu chuẩn tham số vật lý (ma sát, armature, giảm chấn, độ trễ truyền động) và định lượng sai lệch chuyển giao chính sách giữa 2 solver độc lập (PhysX và MuJoCo).",
          en: "Building on the franka_isaaclab manipulation baseline with System Identification (friction, armature, joint damping, actuator lag) and cross-solver policy evaluation comparing PhysX and MuJoCo.",
        },
        deliverables: {
          vi: [
            "Nền tảng hiện có: 3 tác vụ Reach, Lift, Stack cho Franka Emika Panda huấn luyện bằng SKRL PPO.",
            "Bộ công cụ System Identification: tối ưu tham số tiếp xúc, quán tính phản ánh (armature), giảm chấn và độ trễ điều khiển khớp khớp với quỹ đạo chuẩn/thực nghiệm.",
            "Cầu đối chứng Sim-to-Sim chạy cùng checkpoint policy trên MuJoCo (MJCF) để đo độ sụt giảm tỷ lệ thành công, sai số quỹ đạo và sai lệch lực tiếp xúc trước/sau hiệu chuẩn.",
          ],
          en: [
            "Existing baseline: Franka Emika Panda Reach, Lift, and Stack tasks trained with SKRL PPO.",
            "System Identification toolkit fitting contact friction, reflected inertia (armature), damping, and actuator latency against reference trajectories.",
            "Cross-engine Sim-to-Sim harness evaluating the same policy checkpoint in MuJoCo (MJCF) to measure success-rate drop, tracking RMSE, and contact-force error before/after calibration.",
          ],
        },
        validation: {
          vi: "Bảng đối chứng định lượng RMSE quỹ đạo, sai lệch lực tiếp xúc và tỷ lệ hoàn thành tác vụ giữa 2 solver trước và sau System ID + Domain Randomization.",
          en: "Quantitative ablation of trajectory RMSE, contact-force error, and task success rate across both solvers before and after System ID and Domain Randomization.",
        },
        tags: ["System ID", "Sim-to-Sim", "MuJoCo (MJCF)", "Isaac Lab", "PyTorch"],
        repo: "https://github.com/dtruongthinh2409/franka_isaaclab",
        isBaselineRepo: true,
      },
      {
        number: "04",
        tracks: ["sim-eng", "sim-robotics"],
        trackLabels: {
          vi: ["Simulation Engineering", "Simulation Robotics"],
          en: ["Simulation Engineering", "Simulation Robotics"],
        },
        status: "planned",
        title: {
          vi: "Parallel Robustness, Fault-Injection & Release-Gate SIL CI (MuJoCo · Gazebo)",
          en: "Parallel Robustness, Fault-Injection & Release-Gate SIL CI (MuJoCo · Gazebo)",
        },
        summary: {
          vi: "Nền tảng kiểm thử mô phỏng song song không cần phần cứng chuyên biệt (chạy nhẹ trong Docker / GitHub Actions với MuJoCo & Gazebo): quét hàng trăm tổ hợp tham số, tiêm lỗi cảm biến/actuator và tự động quyết định pass/fail cho mỗi bản phát hành điều khiển.",
          en: "A lightweight, containerized parallel simulation CI platform (MuJoCo & Gazebo in Docker / GitHub Actions) running parameter sweeps, sensor/actuator fault injection, and automated pass/fail release gating.",
        },
        deliverables: {
          vi: [
            "Runner mô phỏng song song chạy parameter sweep (khối lượng tải, ma sát sàn, độ dốc, xung lực đẩy ngoại lai) trên MuJoCo / Gazebo chế độ headless.",
            "Module tiêm lỗi (Fault Injection): nhiễu/trôi IMU, trễ encoder, mất gói truyền thông, suy giảm 30–50% mô-men khớp bất kỳ để phát hiện sớm vùng mất ổn định của bộ điều khiển.",
            "Báo cáo Release-Gate CI (HTML/JSON + heatmap tỷ lệ vượt qua theo từng dải tham số) kèm file MCAP + seed để tái lập chính xác mọi ca lỗi trên máy dev chỉ bằng 1 lệnh.",
          ],
          en: [
            "Headless parallel runner sweeping payload mass, floor friction, terrain slope, and external push disturbances across MuJoCo and Gazebo.",
            "Configurable Fault-Injection suite (IMU bias/drift, encoder lag, packet drops, 30–50% joint torque derating) exposing controller stability margins.",
            "Automated Release-Gate CI dashboard (HTML/JSON + robustness heatmaps) exporting MCAP recordings and seeds for one-command failure reproduction.",
          ],
        },
        validation: {
          vi: "Tự động chạy > 200 kịch bản sweep & fault-injection trong CI; chặn regression tự động theo ngưỡng pass/fail và tái lập 100% các ca lỗi từ seed + MCAP.",
          en: "Automated CI execution of 200+ sweep and fault-injection trials with strict pass/fail gating and 100% deterministic failure replay from seed + MCAP.",
        },
        tags: ["Parallel Simulation", "Fault Injection", "MuJoCo", "Gazebo", "SIL CI", "MCAP / Docker"],
        repo: "",
      },
      {
        number: "05",
        tracks: ["digital-twins", "sim-eng"],
        trackLabels: {
          vi: ["Digital Twins", "Simulation Engineering"],
          en: ["Digital Twins", "Simulation Engineering"],
        },
        status: "planned",
        title: {
          vi: "Factory Digital Twin: MuJoCo/Gazebo Physics + Blender Rendering & Live Telemetry",
          en: "Factory Digital Twin: MuJoCo/Gazebo Physics + Blender Rendering & Live Telemetry",
        },
        summary: {
          vi: "Bản sao số nhà máy & trạm robot đóng gói theo đúng quy trình khảo sát thực tế → dựng scene & animation trên Blender → tách lớp MuJoCo/Gazebo chạy vật lý (gói bàn giao ROS 2 cho đội thuật toán) còn Blender (bpy / Cycles / Eevee) đảm nhiệm dựng hình chân thực, kèm đồng bộ telemetry thời gian thực và replay trên Foxglove.",
          en: "An end-to-end factory and workcell digital twin—built in Blender for realistic environments and animations, decoupled into MuJoCo/Gazebo physics worlds (with a turnkey ROS 2 handoff kit) driven back into Blender (bpy / Cycles / Eevee) for photorealistic demos, live telemetry sync, and Foxglove replay.",
        },
        deliverables: {
          vi: [
            "Dựng môi trường nhà máy, ánh sáng công nghiệp, vật liệu PBR và animation dây chuyền trên Blender; xuất tự động cảnh vật lý gọn nhẹ sang MJCF (MuJoCo), SDF (Gazebo) và OpenUSD cho đội thuật toán.",
            "Cầu đồng bộ MuJoCo → Blender (bpy): phát lại quỹ đạo vật lý và tiếp xúc từ MuJoCo trực tiếp vào Blender (Eevee/Cycles) để render video demo khách hàng và xuất dữ liệu ảnh RGB/depth/segmentation có nhãn.",
            "Lớp đồng bộ telemetry thời gian thực (ROS 2 / MQTT / OPC UA) kết hợp kiểm tra vùng an toàn, đo cycle time và ghi log MCAP để tua lại sự cố trên Foxglove.",
          ],
          en: [
            "Author the factory environment, industrial lighting, PBR materials, and line animations in Blender; auto-export lightweight physics worlds to MJCF (MuJoCo), SDF (Gazebo), and OpenUSD for algorithm handoff.",
            "MuJoCo → Blender (bpy) rendering bridge driving photorealistic Eevee/Cycles demo renders and annotated RGB/depth/segmentation exports directly from MuJoCo physics rollouts.",
            "Time-synchronized telemetry bridge (ROS 2 / MQTT / OPC UA) with safety-zone clearance checks, cycle-time analytics, and MCAP / Foxglove incident replay.",
          ],
        },
        validation: {
          vi: "Đồng bộ pose chính xác 1:1 giữa MuJoCo physics và Blender render ở 60 FPS; đội thuật toán chạy được ROS 2 bằng 1 lệnh Docker; độ trễ telemetry < 50 ms và phát lại 100% khung hình từ MCAP.",
          en: "1:1 pose fidelity between MuJoCo physics and Blender renders at 60 FPS; one-command Docker ROS 2 handoff; < 50 ms telemetry latency and bit-accurate MCAP replay.",
        },
        tags: ["Blender (bpy / Cycles)", "MuJoCo Physics", "Gazebo SDF", "ROS 2", "MQTT / OPC UA", "MCAP / Foxglove"],
        repo: "",
      },
    ],
  },

  education: {
    kicker: { vi: "Học vấn", en: "Education" },
    title: { vi: "Học vấn", en: "Education" },
    items: [],
  },

  writing: {
    kicker: { vi: "Bài viết", en: "Writing" },
    title: { vi: "Ghi chú kỹ thuật", en: "Engineering notes" },
    items: [],
  },

  skills: {
    kicker: { vi: "Hệ sinh thái kỹ thuật", en: "Technical Stack" },
    title: {
      vi: "Đa nền tảng mô phỏng, đa vật lý & kiểm chứng",
      en: "Multi-simulator, multiphysics & validation stack",
    },
    groups: [
      {
        title: { vi: "Simulators & Động lực học", en: "Simulators & Dynamics" },
        items: ["MuJoCo", "Gazebo", "Isaac Sim / Isaac Lab", "Rigid-Body & Contact Physics", "Solver & Timestep Tuning"],
      },
      {
        title: { vi: "3D, Rendering & Asset Formats", en: "3D, Rendering & Asset Formats" },
        items: ["Blender (bpy / Cycles / Eevee)", "3D Environment & Animation", "URDF / Xacro", "MJCF", "SDF", "OpenUSD / SimReady"],
      },
      {
        title: { vi: "Đa vật lý & Cảm biến ảo", en: "Multiphysics & Virtual Sensing" },
        items: ["Actuator Modeling (Mech/Elec)", "Thermal Modeling & Derating", "Contact & Impact Loads", "Internal Joint Wrenches", "System Identification"],
      },
      {
        title: { vi: "Digital Twins & Middleware", en: "Digital Twins & Middleware" },
        items: ["ROS 2", "Nav2 / MoveIt 2", "Factory Survey → Scene", "MQTT / OPC UA", "MCAP / Foxglove"],
      },
      {
        title: { vi: "Kiểm thử song song & Học Robot", en: "Parallel Testing & Robot Learning" },
        items: ["Parameter Sweeps", "Fault Injection", "SIL / HIL Release Validation", "PyTorch / SKRL", "Domain Randomization"],
      },
      {
        title: { vi: "Lập trình & Tự động hóa CI/CD", en: "Software & CI/CD Automation" },
        items: ["Python", "C++", "Linux (Ubuntu)", "Docker", "pytest", "GitHub Actions"],
      },
    ],
  },

  contact: {
    kicker: { vi: "Liên hệ", en: "Contact" },
    title: { vi: "Kết nối & trao đổi", en: "Get in touch" },
    body: {
      vi: "Mở cho các cơ hội và trao đổi kỹ thuật về Simulation Robotics, Simulation Engineering, Multiphysics Robot Simulation và Digital Twins.",
      en: "Open to roles and technical discussions around Simulation Robotics, Simulation Engineering, Multiphysics Robot Simulation, and Digital Twins.",
    },
  },
};
