// ADD YOUR PROJECTS HERE
// 1. Copy the file into assets/portfolio/<category>/
// 2. Copy one entry below, change title and file, then save.
// category: "Graphic design", "Video editing", "Web development" or "AI and software"
// image: picture to show   video: .mp4 file   link: website or YouTube address
const PROJECTS = [
  { category: "Graphic design", title: "Biotechnology lecture thumbnail", image: "assets/portfolio/graphic-design/biotechnology.jpg" },
  { category: "Graphic design", title: "Circles one-shot thumbnail", image: "assets/portfolio/graphic-design/circles-one-shot.jpg" },
  { category: "Graphic design", title: "Evolution lecture thumbnail", image: "assets/portfolio/graphic-design/evolution.jpg" },
  { category: "Graphic design", title: "HUCS Online Academy channel banner", image: "assets/portfolio/graphic-design/hucs-banner.jpg" },
  { category: "Graphic design", title: "AI and jobs thumbnail", image: "assets/portfolio/graphic-design/ai-jobs.jpg" },
  { category: "Graphic design", title: "Chemistry top 100 thumbnail options", image: "assets/portfolio/graphic-design/chemistry-100.jpg" },
  { category: "Graphic design", title: "IT job market thumbnail options", image: "assets/portfolio/graphic-design/it-jobs.jpg" },
  { category: "Graphic design", title: "Boundless series thumbnail options", image: "assets/portfolio/graphic-design/boundless-series.jpg" },
  { category: "Graphic design", title: "Gaming thumbnail, before and after", image: "assets/portfolio/graphic-design/call-of-duty.jpg" },
  { category: "Video editing", title: "Verenic Studio Showreel", status: "Brand motion",
    desc: "Brand motion sequence and visual identity showreel produced for the Verenic Studio launch.",
    features: ["Kinetic brand identity reveal", "Optimised loop for web showcase"],
    video: "assets/videos/verenic-showreel.mp4" },
  { category: "Web development", title: "Smart Gaon 2.0", status: "Hackathon prototype",
    desc: "A single platform concept that brings village services together: agriculture, education, jobs, government schemes, healthcare and local trade.",
    features: ["Farmer tools: weather, mandi prices, crop advice and equipment", "Student area: courses, scholarships and career guidance", "Government schemes and a village marketplace", "Problem report form, announcements and emergency numbers", "Village progress dashboard (sample data)"],
    link: "https://smartgaon2.netlify.app/" },
  { category: "Web development", title: "GrainGuard AI", status: "Web prototype",
    desc: "A web interface prototype supporting warehouse grain-loss monitoring and early anomaly visibility concepts.",
    features: ["Interactive monitoring dashboard concept", "Aligned with Verenic's acoustic sensing research"],
    link: "https://grain-guardai.netlify.app/" },
  { category: "Web development", title: "Imagix", status: "Web application",
    desc: "A responsive web application designed and deployed as part of Verenic Studio's growing web portfolio.",
    features: ["Clean, responsive front-end interface", "Hosted live on Netlify"],
    link: "https://imagix-tso.netlify.app/" },
  { category: "AI and software", title: "SmartCar AI", status: "Personal project prototype",
    desc: "Smart Vehicle Price Prediction and Recommendation System: a machine learning app that estimates a car's price and recommends suitable options.",
    features: ["Inputs: brand, model, year, fuel type, transmission and kilometres driven", "Built with Python, Pandas, NumPy, Scikit-learn and Streamlit"],
    link: "https://smartcar-ai-3xttyhglg8wdayok5vz2re.streamlit.app/" },

  // Examples (remove the // to use):
  // { category: "Video editing", title: "My reel", video: "assets/portfolio/video-editing/reel.mp4" },
  // { category: "Video editing", title: "YouTube edit", link: "https://youtu.be/VIDEO_ID" },
  // { category: "Web development", title: "Client site", image: "assets/portfolio/web-development/site.jpg", link: "https://example.com" },
];

// CASE STUDIES for the "Ideas in development" cards (same order as the cards)
const CASES = [
  { title: "Smart Vehicle Price Prediction and Recommendation", stage: "Personal project prototype",
    link: ["Open the live app", "https://smartcar-ai-3xttyhglg8wdayok5vz2re.streamlit.app/"],
    parts: [
      ["The problem", "Buyers find it hard to judge whether a vehicle is fairly priced."],
      ["The solution", "A machine learning app that estimates a car's price and recommends suitable options."],
      ["How it works", "The user enters brand, model, manufacturing year, fuel type, transmission and kilometres driven. The model uses these to estimate a price."],
      ["Build process", "Developed in Python with Google Colab, Pandas, NumPy and Scikit-learn, with a Streamlit interface. Random Forest, XGBoost, Lasso and Linear Regression were tried, along with GridSearchCV tuning. Linear Regression is currently preferred."],
      ["Limits", "An estimate depends on the training data. It does not replace a physical inspection of the vehicle."],
      ["Next steps", "Publish measured accuracy on unseen data. Vehicle damage detection from photos is an idea under consideration, not a current feature."] ] },
  { title: "Acoustic Sensing for Warehouse Grain-Loss Monitoring", stage: "Research concept, not yet built or field tested",
    parts: [
      ["The problem", "Loss of stored grain is difficult to detect early."],
      ["The idea", "Use sound and vibration sensing to flag possible grain loss or suspicious activity, aimed at warehouses such as those of the Food Corporation of India."],
      ["Proposed design", "Low-cost piezoelectric sensing nodes collect signals. Python software analyses them and flags anomalies, with swarm (ant colony) optimisation and a web dashboard under consideration."],
      ["Planned budget", "About ₹500 per sensing node and ₹10,000 for an initial build. These are estimates."],
      ["Open questions", "Can the sensors separate real events from warehouse noise? How far can one node detect? No accuracy is claimed yet."],
      ["Next steps", "Record signals on a small test setup, compare normal and disturbed conditions, then decide whether to continue."] ] },
  { title: "Smart Village 2.0", stage: "Concept with a related web prototype",
    link: ["Open the Smart Gaon 2.0 prototype", "https://smartgaon2.netlify.app/"],
    parts: [
      ["The problem", "Rural communities have limited access to data-driven digital services."],
      ["The idea", "Bring connected sensing, data and digital tools together to improve services and resource management in villages."],
      ["What exists now", "Smart Gaon 2.0, a hackathon web prototype covering agriculture, education, jobs, government schemes, healthcare, a marketplace and problem reporting. Its figures are sample data."],
      ["Not built yet", "The IoT sensing layer is proposed."],
      ["Next steps", "Talk to villagers about which service matters most, then make that one work with real data."] ] },
];
