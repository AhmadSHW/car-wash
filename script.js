function hideButton() {
	document.getElementById('show-more-btn').style.display = 'none';
}

function changeHeroImage() {
	document.getElementById('main-car-img').src = 'blue-super-car.png';
}

function decreaseAppointment(btn) {
	let countElement = btn.parentElement.querySelector('.count');
	let currentCount = parseInt(countElement.innerText);

	if (currentCount > 0) {
		countElement.innerText = currentCount - 1 ;
	}
	else {
		alert("no more appointments available");
	}
}


function changeTestimonial() {
var textElement = document.getElementById("Testimonial-text")
	textElement.innerHTML = "i had a great experience at the car wash, the service was quick and efficient, and my car was cleaned thoroughly with attention to detail, the staff were professional and committed to provide the best service possible, and the prices were reasonable consedring the quality of the work, i will be coming back and would recommend this car wash to anyone looking for an excellent service";
	text.style.color = "#2d5a27";
var imageElement = document.getElementById("client-img");
	imageElement.src ="unstisified.png";
} 