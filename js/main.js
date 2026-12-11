// main.js —— 首页导航菜单右侧实时显示日期和时间
// 依据教材 17.8.3 节：用 Date 对象配合 setInterval 每秒刷新

var date = "";
var weekday = "";

// 用 Date 对象的 getDay() 取星期几，再用 switch 转成中文
var week = new Date().getDay();
switch (week) {
    case 0:
        weekday = "星期日"; break;
    case 1:
        weekday = "星期一"; break;
    case 2:
        weekday = "星期二"; break;
    case 3:
        weekday = "星期三"; break;
    case 4:
        weekday = "星期四"; break;
    case 5:
        weekday = "星期五"; break;
    case 6:
        weekday = "星期六"; break;
}

date = `${new Date().getFullYear()}年${parseInt(new Date().getMonth()) + 1}月${new Date().getDate()}日 ${weekday}`;

// 每秒调用一次 showtime()，动态刷新
var timerID = window.setInterval("showtime()", 1000);

function showtime() {
    let datetime = new Date();
    let time = "";

    // 不足两位时补零
    time += datetime.getHours() < 10 ? `0${datetime.getHours()}:` : `${datetime.getHours()}:`;
    time += datetime.getMinutes() < 10 ? `0${datetime.getMinutes()}:` : `${datetime.getMinutes()}:`;
    time += datetime.getSeconds() < 10 ? `0${datetime.getSeconds()}` : `${datetime.getSeconds()}`;

    // 获取 <div id="date-time"></div> 并用 innerHTML 写入日期时间
    document.getElementById("date-time").innerHTML = `${date} ${time}`;
}
