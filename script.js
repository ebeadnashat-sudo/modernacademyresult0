const students = {
  "22301246": {
    name: "عبيد نشأت عبيد يوسف",
    department: "الإدارة والمحاسبة",
    level: "2",
    grades: [
      ["المحاسبة الحكومية", "2", "2", "B"],
      ["ريادة الأعمال والمشروعات الصغيرة", "2", "2", "C"],
      ["الإدارة المالية", "2", "2", "D"],
      ["المحاسبة الإدارية", "2", "2", "D"],
      ["نظم المعلومات المحاسبية", "2", "2", "D"],
      ["الإدارة الإستراتيجية", "2", "2", "C"]
    ]
  }
};

document.getElementById("searchBtn").addEventListener("click", function () {

  const code = document.getElementById("code").value.trim();
  const result = document.getElementById("result");
  const error = document.getElementById("error");

  if (students[code]) {
    result.style.display = "block";
    error.textContent = "";
  } else {
    result.style.display = "none";
    error.textContent = "❌ الكود غير موجود";
  }

});