const button = document.querySelector("#helloButton");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  const now = new Date().toLocaleString("zh-CN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  message.textContent = `项目已经跑起来了：${now}`;
});
