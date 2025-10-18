import React from 'react'

const About = () => {

  return (
        <div className="container my-10" >
            <h2>About Us</h2>
            <div className="accordion" id="accordionExample">
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                        <strong>1. Your All-in-One Digital Notebook</strong> 
                        </button>
                    </h2>
                    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                        In today's fast-paced world, keeping track of your thoughts, tasks, and ideas can be challenging. Our platform provides an intuitive and user-friendly solution to organize all your notes in one place. Whether you’re a student, professional, or creative, our digital notebook is designed to adapt to your needs, offering features like categorization, tagging, and seamless search functionality. Say goodbye to scattered sticky notes and hello to an organized, digital workspace.
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                            <strong>Free to use</strong> 
                        </button>
                    </h2>
                    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                        We believe that everyone should have access to a powerful and reliable tool for organizing their thoughts and ideas. That’s why our notekeeping platform is completely free to use. There are no hidden fees, trial periods, or limitations on features. Enjoy unlimited notes, collaboration, and storage without ever worrying about costs. Our goal is to empower you to stay organized and productive without any financial burden.
                        </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                            <strong>3. Secure and Accessible Anywhere</strong>
                        </button>
                    </h2>
                    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                        Your notes are personal, and we take security seriously. Our platform ensures that your data is encrypted and stored securely, giving you peace of mind. With cloud-based access, you can retrieve your notes from any device, anywhere, at any time. Whether you’re on the go or working from home, your digital notebook is always within reach. Plus, with offline access, you can keep working even without an internet connection.
                        </div>
                    </div>
                </div>
            </div>
            {/* <button type="button" onClick={toggleStyle} className="btn btn-primary my-3">{btnText}</button> */}
        </div>
    </div>
  )
}

export default About
