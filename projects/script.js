// ================= NAVIGATION =================

$(document).ready(function () {
  $("#menu").click(function () {
    $(this).toggleClass("fa-times");
    $(".navbar").toggleClass("nav-toggle");
  });

  $(window).on("scroll load", function () {
    $("#menu").removeClass("fa-times");
    $(".navbar").removeClass("nav-toggle");

    $("#scroll-top").toggleClass("active", window.scrollY > 60);
  });

  // Load projects after DOM is ready
  loadProjects();
});

// ================= PAGE TITLE =================

document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "visible") {
    document.title = "Projects | Portfolio - Pranjal Chansauriya";
  } else {
    document.title = "Come Back To Portfolio";
  }

  $("#favicon").attr("href", "/assets/images/favicon.png");
});

// ================= FETCH PROJECTS =================

async function getProjects() {
  const response = await fetch("./projects.json");

  if (!response.ok) {
    throw new Error(`Failed to load projects: ${response.status}`);
  }

  return response.json();
}

// ================= DISPLAY PROJECTS =================

function showProjects(projects) {
  const projectsContainer = document.querySelector(".work .box-container");

  let projectsHTML = "";

  projects.forEach((project) => {
    // Check whether the image already has an extension
    const imageName = /\.(png|jpg|jpeg|webp|gif|svg)$/i.test(project.image)
      ? project.image
      : `${project.image}.png`;

    projectsHTML += `

      <div class="grid-item ${project.category}">

        <div class="box tilt">

          <img
            draggable="false"
            src="../assets/images/projects/${imageName}"
            alt="${project.name}"
            loading="lazy"
          />

          <div class="content">

            <div class="tag">
              <h3>${project.name}</h3>
            </div>

            <div class="desc">

              <p>${project.desc}</p>

              <div class="btns">

                <a href="${project.links.view}"
                   class="btn"
                   target="_blank"
                   rel="noopener noreferrer">
                  <i class="fas fa-eye"></i> View
                </a>

                <a href="${project.links.code}"
                   class="btn"
                   target="_blank"
                   rel="noopener noreferrer">
                  Code <i class="fas fa-code"></i>
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

    `;
  });

  projectsContainer.innerHTML = projectsHTML;

  initializeFilters();
}

// ================= PROJECT FILTERS =================

function initializeFilters() {
  if (typeof $.fn.isotope !== "function") {
    console.error("Isotope library is not loaded");
    return;
  }

  const $grid = $(".work .box-container").isotope({
    itemSelector: ".grid-item",
    layoutMode: "fitRows",
  });

  $(".button-group")
    .off("click.projectFilter", "button")
    .on("click.projectFilter", "button", function () {
      $(".button-group .is-checked").removeClass("is-checked");

      $(this).addClass("is-checked");

      const filterValue = $(this).attr("data-filter");

      $grid.isotope({
        filter: filterValue,
      });
    });

  // Update layout when images finish loading

  $(".work .box-container img").on("load", function () {
    $grid.isotope("layout");
  });
}

// ================= LOAD PROJECTS =================

async function loadProjects() {
  try {
    const projects = await getProjects();

    if (!Array.isArray(projects)) {
      throw new Error("Invalid projects JSON format");
    }

    showProjects(projects);
  } catch (error) {
    console.error("Project loading error:", error);

    const container = document.querySelector(".work .box-container");

    if (container) {
      container.innerHTML = `
        <p style="text-align: center;">
          Unable to load projects. Please try again later.
        </p>
      `;
    }
  }
}

// ================= TAWK.TO LIVE CHAT =================

var Tawk_API = Tawk_API || {};
var Tawk_LoadStart = new Date();

(function () {
  const script = document.createElement("script");

  script.async = true;

  script.src = "https://embed.tawk.to/6a55d7ae6076b81d4b66765e/1jtfl50ma";

  script.charset = "UTF-8";

  script.setAttribute("crossorigin", "*");

  document.head.appendChild(script);
})();
