function showTab(tabName) {
    let tabs = document.querySelectorAll(".tab-content");

    tabs.forEach(function(tab) {
        tab.classList.remove("active");
    });

    document.getElementById(tabName).classList.add("active");
}

function getNumber(id) {
    let value = document.getElementById(id).value;

    if (value === "") {
        return 0;
    }

    return Number(value);
}

function formatDate(date) {
    return date.toLocaleString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}

function showCurrentTime() {
    let now = new Date();
    document.getElementById("currentTime").innerText = formatDate(now);
}

function setDefaultYear() {
    let currentYear = new Date().getFullYear();
    document.getElementById("diffYear").value = currentYear;
}

function addMonths(date, months) {
    let newDate = new Date(date);
    let oldDay = newDate.getDate();

    newDate.setMonth(newDate.getMonth() + months);

    if (newDate.getDate() < oldDay) {
        newDate.setDate(0);
    }

    return newDate;
}

function addYears(date, years) {
    let newDate = new Date(date);
    newDate.setFullYear(newDate.getFullYear() + years);
    return newDate;
}

function round2(number) {
    return Math.round(number * 100) / 100;
}

function secondsToSelectedUnits(totalSeconds, units) {
    let selectedCount = 0;

    for (let key in units) {
        if (units[key]) {
            selectedCount++;
        }
    }

    if (selectedCount === 0) {
        return totalSeconds + " seconds";
    }

    if (selectedCount === 1) {
        if (units.seconds) return round2(totalSeconds) + " seconds";
        if (units.minutes) return round2(totalSeconds / 60) + " minutes";
        if (units.hours) return round2(totalSeconds / 60 / 60) + " hours";
        if (units.days) return round2(totalSeconds / 60 / 60 / 24) + " days";
        if (units.weeks) return round2(totalSeconds / 60 / 60 / 24 / 7) + " weeks";
        if (units.months) return round2(totalSeconds / 60 / 60 / 24 / 30) + " months";
        if (units.years) return round2(totalSeconds / 60 / 60 / 24 / 365) + " years";
    }

    let parts = [];

    if (units.years) {
        let years = Math.floor(totalSeconds / (365 * 24 * 60 * 60));
        totalSeconds = totalSeconds % (365 * 24 * 60 * 60);
        if (years > 0) parts.push(years + " years");
    }

    if (units.months) {
        let months = Math.floor(totalSeconds / (30 * 24 * 60 * 60));
        totalSeconds = totalSeconds % (30 * 24 * 60 * 60);
        if (months > 0) parts.push(months + " months");
    }

    if (units.weeks) {
        let weeks = Math.floor(totalSeconds / (7 * 24 * 60 * 60));
        totalSeconds = totalSeconds % (7 * 24 * 60 * 60);
        if (weeks > 0) parts.push(weeks + " weeks");
    }

    if (units.days) {
        let days = Math.floor(totalSeconds / (24 * 60 * 60));
        totalSeconds = totalSeconds % (24 * 60 * 60);
        if (days > 0) parts.push(days + " days");
    }

    if (units.hours) {
        let hours = Math.floor(totalSeconds / (60 * 60));
        totalSeconds = totalSeconds % (60 * 60);
        if (hours > 0) parts.push(hours + " hours");
    }

    if (units.minutes) {
        let minutes = Math.floor(totalSeconds / 60);
        totalSeconds = totalSeconds % 60;
        if (minutes > 0) parts.push(minutes + " minutes");
    }

    if (units.seconds) {
        let seconds = Math.floor(totalSeconds);
        if (seconds > 0) parts.push(seconds + " seconds");
    }

    if (parts.length === 0) {
        return "0";
    }

    return parts.join(", ");
}

function calculateDifference() {
    let now = new Date();

    let year = getNumber("diffYear");
    let month = getNumber("diffMonth");
    let day = getNumber("diffDay");
    let hour = getNumber("diffHour");
    let minute = getNumber("diffMinute");
    let second = getNumber("diffSecond");

    if (year === 0 || month === 0 || day === 0) {
        document.getElementById("differenceResult").innerText =
            "Please enter year, month and day.";
        return;
    }

    let targetDate = new Date(year, month - 1, day, hour, minute, second);

    let differenceMilliseconds;
    let statusText;

    if (targetDate > now) {
        differenceMilliseconds = targetDate.getTime() - now.getTime();
        statusText = "This date is in the future.";
    } else if (targetDate < now) {
        differenceMilliseconds = now.getTime() - targetDate.getTime();
        statusText = "This date is in the past.";
    } else {
        document.getElementById("differenceResult").innerText =
            "This date is exactly now.";
        return;
    }

    let totalSeconds = Math.floor(differenceMilliseconds / 1000);

    let units = {
        seconds: document.getElementById("diffSeconds").checked,
        minutes: document.getElementById("diffMinutes").checked,
        hours: document.getElementById("diffHours").checked,
        days: document.getElementById("diffDays").checked,
        weeks: document.getElementById("diffWeeks").checked,
        months: document.getElementById("diffMonths").checked,
        years: document.getElementById("diffYears").checked
    };

    let resultText = secondsToSelectedUnits(totalSeconds, units);

    document.getElementById("differenceResult").innerText =
        "Target date: " + formatDate(targetDate) +
        "\n" + statusText +
        "\nDifference: " + resultText;
}

function calculateTime() {
    let now = new Date();

    let seconds = getNumber("calcSeconds");
    let minutes = getNumber("calcMinutes");
    let hours = getNumber("calcHours");
    let days = getNumber("calcDays");
    let weeks = getNumber("calcWeeks");
    let months = getNumber("calcMonths");
    let years = getNumber("calcYears");

    let direction = document.getElementById("calcDirection").value;

    let totalMilliseconds = 0;

    totalMilliseconds += seconds * 1000;
    totalMilliseconds += minutes * 60 * 1000;
    totalMilliseconds += hours * 60 * 60 * 1000;
    totalMilliseconds += days * 24 * 60 * 60 * 1000;
    totalMilliseconds += weeks * 7 * 24 * 60 * 60 * 1000;

    let resultDate;

    if (direction === "plus") {
        resultDate = new Date(now.getTime() + totalMilliseconds);
        resultDate = addMonths(resultDate, months);
        resultDate = addYears(resultDate, years);
    } else {
        resultDate = new Date(now.getTime() - totalMilliseconds);
        resultDate = addMonths(resultDate, -months);
        resultDate = addYears(resultDate, -years);
    }

    document.getElementById("calculatorResult").innerText =
        "Current time: " + formatDate(now) +
        "\nResult time: " + formatDate(resultDate);
}

function convertTime() {
    let seconds = getNumber("convSeconds");
    let minutes = getNumber("convMinutes");
    let hours = getNumber("convHours");
    let days = getNumber("convDays");
    let weeks = getNumber("convWeeks");
    let months = getNumber("convMonths");
    let years = getNumber("convYears");

    let totalSeconds = 0;

    totalSeconds += seconds;
    totalSeconds += minutes * 60;
    totalSeconds += hours * 60 * 60;
    totalSeconds += days * 24 * 60 * 60;
    totalSeconds += weeks * 7 * 24 * 60 * 60;
    totalSeconds += months * 30 * 24 * 60 * 60;
    totalSeconds += years * 365 * 24 * 60 * 60;

    let units = {
        seconds: document.getElementById("convOutSeconds").checked,
        minutes: document.getElementById("convOutMinutes").checked,
        hours: document.getElementById("convOutHours").checked,
        days: document.getElementById("convOutDays").checked,
        weeks: document.getElementById("convOutWeeks").checked,
        months: document.getElementById("convOutMonths").checked,
        years: document.getElementById("convOutYears").checked
    };

    let resultText = secondsToSelectedUnits(totalSeconds, units);

    document.getElementById("converterResult").innerText = resultText;
}

/* Чтобы колесико мыши случайно не меняло number input */
document.addEventListener("wheel", function(event) {
    if (document.activeElement.type === "number") {
        document.activeElement.blur();
    }
});

setDefaultYear();
showCurrentTime();
setInterval(showCurrentTime, 1000);