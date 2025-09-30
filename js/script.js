//Animations init
new WOW().init(); 

function validateForm() {
    var name =  document.getElementById('form-contact-name').value;
    if (name == "") {
        $('#danger-modal-message').text("Name cannot be empty");
        $('#danger-modal').modal();
        document.getElementById('status').innerHTML = "Name cannot be empty";
        return false;
    }
    var email =  document.getElementById('form-contact-email').value;
    if (email == "") {
        $('#danger-modal-message').text("Email cannot be empty");
        $('#danger-modal').modal();
        document.getElementById('status').innerHTML = "Email cannot be empty";
        return false;
    } else {
        var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        if(!re.test(email)){
            $('#danger-modal-message').text("Email format invalid");
            $('#danger-modal').modal();
            document.getElementById('status').innerHTML = "Email format invalid";
            return false;
        }
    }
    var subject =  document.getElementById('form-contact-subject').value;
    if (subject == "") {
        $('#danger-modal-message').text("Subject cannot be empty");
        $('#danger-modal').modal();
        document.getElementById('status').innerHTML = "Subject cannot be empty";
        return false;
    }
    var message =  document.getElementById('form-contact-message').value;
    if (message == "") {
        $('#danger-modal-message').text("Message cannot be empty");
        $('#danger-modal').modal();
        document.getElementById('status').innerHTML = "Message cannot be empty";
        return false;
    }

	document.getElementById('status').innerHTML = "Sending...";
	var formData = {
	    name: $('input[name=name]').val(),
	    email: $('input[name=email]').val(),
	    subject: $('input[name=subject]').val(),
	    message: $('textarea[name=message]').val()
	};

	$.ajax({
        type: "POST",
        url: "mail.php",
    	data: formData,
    	success: function(data, textStatus, jqXHR)
    	{
    	    $('#status').text(textStatus);
    	    if (data.code){ //If mail was sent successfully, reset the form.
                $('#contact-form').closest('form').find("input[type=text], textarea").val("");
                $('#success-modal-message').text(data.message);
                $('#success-modal').modal();
            }
            else{
                $('#danger-modal-message').text(data.message);
                $('#danger-modal').modal();
            }
    	},
    	error: function (jqXHR, textStatus, errorThrown)
    	{  
            $('#danger-modal-message').text(textStatus);
            $('#danger-modal').modal();
    	    $('#status').text(jqXHR.status+" "+textStatus);
    	}
	});
}

// Info Modal cookie
$(function() {
    function GetCookie(name) {
        var arg = name + "=";
        var alen = arg.length;
        var clen = document.cookie.length;
        var i=0;

        while (i < clen) {
            var j = i + alen;
                if (document.cookie.substring(i,j) == arg) return "here";
                i = document.cookie.indexOf(" ", i) + 1;
                if (i == 0) break;
        }

        return null;
    }
    var visit = GetCookie("COOKIE");
    if (visit == null) $('#siteInfoModal').modal('show');

    var expire = new Date();
    expire = new Date(expire.getTime()+7776000000);
    document.cookie = "COOKIE=here; expires=" + expire;
});
// function createStarfield(canvas) {
//     const ctx = canvas.getContext("2d");
//     let stars = [];
//     // Number of stars depends on screen size
//     let numStars = Math.floor((window.innerWidth * window.innerHeight) / 5000);

//     function init() {
//         stars = [];
//         resize();
//         for (let i = 0; i < numStars; i++) {
//             stars.push({
//                 x: Math.random() * canvas.width,
//                 y: Math.random() * canvas.height,
//                 z: Math.random() * canvas.width
//             });
//         }
//     }

//     function resize() {
//         canvas.width = canvas.offsetWidth;
//         canvas.height = canvas.offsetHeight;
//     }

//     function animate() {
//         // Neon gradient background
//         let gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
//         gradient.addColorStop(0, "#0d0d3f");   // dark blue top
//         gradient.addColorStop(0.5, "#1a0033"); // deep purple middle
//         gradient.addColorStop(1, "#000000");   // black bottom
//         ctx.fillStyle = gradient;
//         ctx.fillRect(0, 0, canvas.width, canvas.height);

//         // Draw stars
//         for (let i = 0; i < stars.length; i++) {
//             let star = stars[i];
//             star.z -= 2; // star speed
//             if (star.z <= 0) {
//                 star.x = Math.random() * canvas.width;
//                 star.y = Math.random() * canvas.height;
//                 star.z = canvas.width;
//             }

//             let k = 128.0 / star.z;
//             let px = star.x * k + canvas.width / 2;
//             let py = star.y * k + canvas.height / 2;

//             if (px >= 0 && px <= canvas.width && py >= 0 && py <= canvas.height) {
//                 let size = (1 - star.z / canvas.width) * 2;

//                 // Random neon colors
//                 const colors = ["#00ffff", "#66ccff", "#ff33cc", "#cc66ff", "#ffffff"];
//                 ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];

//                 // Glow effect
//                 ctx.shadowColor = ctx.fillStyle;
//                 ctx.shadowBlur = 10;

//                 ctx.beginPath();
//                 ctx.arc(px, py, size, 0, 2 * Math.PI);
//                 ctx.fill();

//                 // Reset glow so it doesn't affect everything else
//                 ctx.shadowBlur = 0;
//             }
//         }

//         requestAnimationFrame(animate);
//     }

//     window.addEventListener("resize", init);
//     init();
//     animate();
// }

// // Attach starfield to all sections with .stars-bg
// document.querySelectorAll(".stars-bg").forEach(canvas => {
//     createStarfield(canvas);
// });


// Reveal sections on scroll
// const observer = new IntersectionObserver(entries => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       entry.target.classList.add('show');
//     }
//   });
// }, { threshold: 0.2 });

// // Attach observer to all sections with fade effect
// document.querySelectorAll('.fade-section').forEach(sec => {
//   observer.observe(sec);
// });




// JS (use only one canvas now) 

function createStarfield(canvas) {
    const ctx = canvas.getContext("2d");
    let stars = [];
    let numStars;

    function init() {
        resize();
        stars = [];
        numStars = Math.floor((canvas.width * canvas.height) / 5000);
        for (let i = 0; i < numStars; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                z: Math.random() * canvas.width
            });
        }
    }

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function animate() {
        // Neon gradient background
        let gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, "#0d0d3f");
        gradient.addColorStop(0.5, "#1a0033");
        gradient.addColorStop(1, "#000000");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < stars.length; i++) {
            let star = stars[i];

        // Move stars slowly for parallax effect
        star.y += 0.2; 
        if (star.y > canvas.height) {
        star.x = Math.random() * canvas.width;
        star.y = 0;
        }

     // Star size
        let size = Math.random() * 1.5;

        // Colors for neon glow
        const colors = ["#00ffff", "#66ccff", "#ff33cc", "#cc66ff", "#ffffff"];
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];

        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 6;

        ctx.beginPath();
        ctx.arc(star.x, star.y, size, 0, 2 * Math.PI);
        ctx.fill();

        ctx.shadowBlur = 0;
    }

        requestAnimationFrame(animate);
    }

    window.addEventListener("resize", init);
    init();
    animate();
}

// Run starfield once for the whole page
createStarfield(document.getElementById("starfield"));



// HOLAMIGO 

// function createStarfield() {
//   this.x = Math.random() * canvas.width;
//   this.y = canvas.height; // start at bottom
//   this.size = Math.random() * 3 + 1;
//   this.speedY = Math.random() * -2 - 1; // upward velocity
// }

// Particle.prototype.update = function() {
//   this.y += this.speedY;
// };




// mail section 


// require('dotenv').config();
// const express = require('express');
// const nodemailer = require('nodemailer');
// const app = express();
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));

// app.post('/send', async (req, res) => {
//   const { name, email, subject, message } = req.body;
//   try {
//     const transporter = nodemailer.createTransport({
//       host: 'smtp.gmail.com',
//       port: 465,
//       secure: true,
//       auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
//     });

//     await transporter.sendMail({
//       from: `"${name}" <${email}>`,
//       to: process.env.TO_EMAIL,
//       subject: subject || 'Website Contact',
//       text: `Name: ${name}\nEmail: ${email}\n\n${message}`
//     });
//     res.json({ success: true });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, error: err.toString() });
//   }
// });

// app.listen(process.env.PORT || 3000, ()=> console.log('Listening'));


                                                    // Using a simple alert (quickest way)


// Initialize EmailJS
  (function(){
    emailjs.init("m7f9KiG_nZsURr_2g"); // 🔹 Replace with your Public Key
  })();

  // Handle form submission
  document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const successMsg = document.getElementById("form-message");

    emailjs.sendForm("service_nf0enc7", "template_ilokd2k", this)
      .then(() => {
        successMsg.style.display = "block";
        successMsg.textContent = "✅ Message sent successfully!";
        this.reset(); // clear form
        setTimeout(() => { successMsg.style.display = "none"; }, 5000);
      }, (error) => {
        successMsg.style.display = "block";
        successMsg.textContent = "❌ Failed to send message.";
      });
  });


// hove reffect 
// function stopAnimate(card) {
//   card.style.animationPlayState = "paused"; // Stop movement
//   card.classList.add("pop-up");             // Pop up effect
// }

// function resumeAnimate(card) {
//   card.style.animationPlayState = "running"; // Resume movement
//   card.classList.remove("pop-up");           // Remove pop up
// }

// JavaScript (duplicate for seamless loop + click to expand)


const track = document.querySelector('.carousel-track');
const certificates = Array.from(track.children);

// Duplicate certificates for continuous loop
certificates.forEach(cert => {
  track.appendChild(cert.cloneNode(true));
});

// Optional: click to view full-screen certificate
track.addEventListener('click', (e) => {
  if (e.target.classList.contains('certificate')) {
    const fullScreenDiv = document.createElement('div');
    fullScreenDiv.style.position = 'fixed';
    fullScreenDiv.style.top = '0';
    fullScreenDiv.style.left = '0';
    fullScreenDiv.style.width = '100%';
    fullScreenDiv.style.height = '100%';
    fullScreenDiv.style.background = 'rgba(0,0,0,0.8)';
    fullScreenDiv.style.display = 'flex';
    fullScreenDiv.style.justifyContent = 'center';
    fullScreenDiv.style.alignItems = 'center';
    fullScreenDiv.style.zIndex = '9999';

    const img = e.target.cloneNode(true);
    img.style.width = 'auto';
    img.style.maxHeight = '90%';
    img.style.boxShadow = '0 0 20px white';
    
    fullScreenDiv.appendChild(img);
    document.body.appendChild(fullScreenDiv);

    fullScreenDiv.addEventListener('click', () => {
      fullScreenDiv.remove();
    });
  }
});
