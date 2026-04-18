function openTab(evt, tabId) {
    // 1. إخفاء كل العناصر اللي عندها class "tab-content"
    let contents = document.getElementsByClassName("tab-content");
    for (let content of contents) {
      content.style.display = "none";
    }
  
    // 2. إزالة class "active" من كل الأزرار
    let buttons = document.getElementsByClassName("tab-btn");
    for (let btn of buttons) {
      btn.className = btn.className.replace(" active", "");
    }
  
    // 3. إظهار العنصر المطلوب وإضافة class "active" للزرار اللي اتضغط عليه
    document.getElementById(tabId).style.display = "block";
    evt.currentTarget.className += " active";
  }