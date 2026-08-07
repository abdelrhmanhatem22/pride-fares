// const opening = document.getElementById("opening");
// const music = document.getElementById("music");
// const musicBtn = document.getElementById("musicBtn");

// let playing = false;



// // فتح الظرف

// opening.addEventListener("click",()=>{

//     opening.classList.add("open");
//     setTimeout(()=>{
//         opening.style.display="none";
//     },1200);
//     music.play()
//     .then(()=>{
//         playing=true;
//     })
//     .catch(()=>{});

// });
// // ==========================
// // Countdown
// // ==========================

// // الموعد النهائي للعداد
// const eventDate = new Date("August 22, 2026 07:50:00").getTime();


// function countdown() {

//     // الوقت الحالي
//     const now = new Date().getTime();

//     // الوقت المتبقي
//     const distance = eventDate - now;


//     // لو العداد انتهى
//     if (distance <= 0) {

//         document.getElementById("days").innerHTML = "00";
//         document.getElementById("hours").innerHTML = "00";
//         document.getElementById("minutes").innerHTML = "00";
//         document.getElementById("seconds").innerHTML = "00";

//         return;
//     }


//     // حساب الأيام
//     const days = Math.floor(
//         distance / (1000 * 60 * 60 * 24)
//     );


//     // حساب الساعات
//     const hours = Math.floor(
//         (distance % (1000 * 60 * 60 * 24)) /
//         (1000 * 60 * 60)
//     );


//     // حساب الدقائق
//     const minutes = Math.floor(
//         (distance % (1000 * 60 * 60)) /
//         (1000 * 60)
//     );


//     // حساب الثواني
//     const seconds = Math.floor(
//         (distance % (1000 * 60)) /
//         1000
//     );


//     // عرض الأيام
//     document.getElementById("days").innerHTML =
//         String(days).padStart(2, "0");


//     // عرض الساعات
//     document.getElementById("hours").innerHTML =
//         String(hours).padStart(2, "0");


//     // عرض الدقائق
//     document.getElementById("minutes").innerHTML =
//         String(minutes).padStart(2, "0");


//     // عرض الثواني
//     document.getElementById("seconds").innerHTML =
//         String(seconds).padStart(2, "0");
// }


// // تشغيل العداد أول ما الصفحة تفتح
// countdown();


// // تحديث العداد كل ثانية
// setInterval(countdown, 1000);





// // ظهور الأقسام عند النزول


// const sections = document.querySelectorAll(".reveal");


// const observer = new IntersectionObserver((entries)=>{


// entries.forEach(entry=>{


//     if(entry.isIntersecting){

//         entry.target.classList.add("show");

//     }


// });


// },{
// threshold:.2
// });



// sections.forEach(section=>{

// observer.observe(section);

// });

























































// ==========================
// Opening + Music
// ==========================

const opening = document.getElementById("opening");
const music = document.getElementById("music");

let playing = false;


// حفظ مكان الأغنية كل ثانية
music.addEventListener("timeupdate", () => {

    localStorage.setItem(
        "musicTime",
        music.currentTime
    );

});


// فتح الظرف وتشغيل الموسيقى
opening.addEventListener("click", () => {

    opening.classList.add("open");

    setTimeout(() => {
        opening.style.display = "none";
    }, 1200);


    // استرجاع مكان الأغنية
    const savedTime = localStorage.getItem("musicTime");

    if (savedTime) {
        music.currentTime = Number(savedTime);
    }


    music.play()
        .then(() => {

            playing = true;

            localStorage.setItem(
                "musicPlaying",
                "true"
            );

        })
        .catch(() => {});

});


// ==========================
// بعد Reload
// ==========================

if (
    localStorage.getItem("musicPlaying") === "true"
) {

    const savedTime =
        localStorage.getItem("musicTime");

    if (savedTime) {
        music.currentTime = Number(savedTime);
    }


    // محاولة التشغيل تلقائيًا
    music.play()
        .then(() => {

            playing = true;

        })
        .catch(() => {

            // لو المتصفح منع التشغيل
            // أول لمسة في الصفحة تشغل الموسيقى

            const resumeMusic = () => {

                music.play()
                    .then(() => {

                        playing = true;

                        localStorage.setItem(
                            "musicPlaying",
                            "true"
                        );

                    })
                    .catch(() => {});

            };


            document.addEventListener(
                "click",
                resumeMusic,
                { once: true }
            );

        });

}































// // ==========================
// // Opening + Music
// // ==========================

// // const opening = document.getElementById("opening");
// // const music = document.getElementById("music");
// // const musicBtn = document.getElementById("musicBtn");

// // let playing = false;


// // // فتح الظرف وتشغيل الموسيقى
// // opening.addEventListener("click", () => {

// //     opening.classList.add("open");

// //     setTimeout(() => {
// //         opening.style.display = "none";
// //     }, 1200);

// //     music.play()
// //         .then(() => {
// //             playing = true;

// //             if (musicBtn) {
// //                 musicBtn.classList.add("playing");
// //             }
// //         })
// //         .catch((error) => {
// //             console.log("Music could not play:", error);
// //         });

// // });


// opening = document.getElementById("opening");
// const music = document.getElementById("music");
// const musicBtn = document.getElementById("musicBtn");

// let playing = false;


// // فتح الظرف وتشغيل الموسيقى
// opening.addEventListener("click", () => {

//     opening.classList.add("open");

//     setTimeout(() => {
//         opening.style.display = "none";
//     }, 1200);

//     music.play()
//         .then(() => {

//             playing = true;

//             localStorage.setItem("musicPlaying", "true");

//             if (musicBtn) {
//                 musicBtn.classList.add("playing");
//             }

//         })
//         .catch(() => {});

// });


// // ==========================
// // Music Button
// // ==========================

// // if (musicBtn) {

// //     musicBtn.addEventListener("click", () => {

// //         if (music.paused) {

// //             music.play()
// //                 .then(() => {
// //                     playing = true;
// //                     musicBtn.classList.add("playing");
// //                 })
// //                 .catch(() => {});

// //         } else {

// //             music.pause();
// //             playing = false;
// //             musicBtn.classList.remove("playing");

// //         }

// //     });

// // }


// // Music Button
// // ==========================

// if (musicBtn) {

//     musicBtn.addEventListener("click", () => {

//         if (music.paused) {

//             music.play()
//                 .then(() => {

//                     playing = true;

//                     localStorage.setItem(
//                         "musicPlaying",
//                         "true"
//                     );

//                     musicBtn.classList.add("playing");

//                 })
//                 .catch(() => {});

//         } else {

//             music.pause();

//             playing = false;

//             localStorage.setItem(
//                 "musicPlaying",
//                 "false"
//             );

//             musicBtn.classList.remove("playing");

//         }

//     });

// }







// if(localStorage.getItem("musicPlaying") === "true") {

//     music.play()
//         .then(() => {

//             playing = true;

//             if (musicBtn) {
//                 musicBtn.classList.add("playing");
//             }

//         })
//         .catch(() => {

// const startMusic = () => {

//                 music.play()
//                     .then(() => {

//                         playing = true;

//                         localStorage.setItem(
//                             "musicPlaying",
//                             "true"
//                         );

//                         if (musicBtn) {
//                             musicBtn.classList.add("playing");
//                         }

//                     })
//                     .catch(() => {});

//                 document.removeEventListener(
//                     "click",
//                     startMusic
//                 );

//             };

//             document.addEventListener(
//                 "click",
//                 startMusic,
//                 { once: true }
//             );

//         });

// }







// ==========================
// Countdown
// ==========================

// الموعد النهائي للعداد
const eventDate = new Date(
    "August 22, 2026 07:50:00"
).getTime();


function countdown() {

    const now = new Date().getTime();

    const distance = eventDate - now;


    // لو العداد انتهى
    if (distance <= 0) {

        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";

        return;
    }


    // الأيام
    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );


    // الساعات
    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );


    // الدقائق
    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );


    // الثواني
    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );


    document.getElementById("days").innerHTML =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerHTML =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerHTML =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerHTML =
        String(seconds).padStart(2, "0");

}


// تشغيل العداد
countdown();


// تحديث كل ثانية
setInterval(countdown, 1000);


// ==========================
// Reveal Sections
// ==========================

const sections = document.querySelectorAll(".reveal");


const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.2
    }
);


sections.forEach((section) => {

    observer.observe(section);

});