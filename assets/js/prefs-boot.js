(function () {
  try {
    var size = localStorage.getItem("cai-text-size");
    var theme = localStorage.getItem("cai-theme");
    if (size === "90" || size === "100" || size === "110" || size === "125") {
      document.documentElement.setAttribute("data-text-size", size);
    } else {
      document.documentElement.setAttribute("data-text-size", "100");
    }
    if (theme === "dark" || theme === "light") {
      document.documentElement.setAttribute("data-theme", theme);
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
  } catch (err) {
    document.documentElement.setAttribute("data-text-size", "100");
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
