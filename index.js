//header toggle
let MenuBtn = document.getElementById('MenuBtn')
MenuBtn.addEventListener('click', function(e){
    document.querySelector('body').classList.toggle('mobile-nav-active');
    this.classList.toggle('fa-xmark')
})
let typed = new Typed('#auto-input',{
    strings: ['Front-End Developer', 'Python Full Stack Developer', 'Back-End Developer'],
    typeSpeed: 90,
    backSpeed: 90,
    backDelay: 100,
    loop:true,
})
const scriptURL = 'https://script.google.com/macros/s/AKfycbx6pzx0sYXOO47QnlZ3G58338FqfK8XhOVHqJNb_wHSXs6EbsgjeRUGwdnpxOWLd9KQIA/exec'
	const form = document.forms['submit-to-google-form']
    const msg = document.getElementById("msg")

	form.addEventListener('submit', e => {
		e.preventDefault()
		fetch(scriptURL, { method: 'POST', body: new FormData(form) })
			.then(response => {
                msg.innerHTML = "Message sent successfully"
                setTimeout(function(){
                    msg.innerHTML = ""
                },5000)
                form.reset()
            })
			.catch(error => console.error('Error!', error.message))
	})