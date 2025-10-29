
      // Date
      const month = document.getElementById("month");
      const dte = document.getElementById("dte");
      const year = document.getElementById("year");

      const hours = document.getElementById("hours");
      const min = document.getElementById("min");
      const sec = document.getElementById("sec");

      setInterval(() => {
        const currentDate = new Date();
        console.log(currentDate);
        month.innerHTML =
          (currentDate.getMonth() + 1 < 10 ? "0" : "") +
          (currentDate.getMonth() + 1);
        dte.innerHTML =
          (currentDate.getDate() < 10 ? "0" : "") + currentDate.getDate();
        year.innerHTML = currentDate.getFullYear();
      });

      setInterval(() => {
        const currentTime = new Date();

        hours.innerHTML =
          (currentTime.getHours() < 10 ? "0" : "") + currentTime.getHours();
        min.innerHTML =
          (currentTime.getMinutes() < 10 ? "0" : "") + currentTime.getMinutes();
        sec.innerHTML =
          (currentTime.getSeconds() < 10 ? "0" : "") + currentTime.getSeconds();
      }, 1000);