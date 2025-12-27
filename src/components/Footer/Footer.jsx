import React from 'react'
import {FaFacebook,FaInstagram, FaTwitter} from 'react-icons/fa'
export default function Footer() {
  return (
    <footer id="footer">
        <div className="container">
          <div className="footer-row">
                <div className="col">
                  <h2>Get In</h2>
                  <p>Lorem ipsum dolor sit amet.</p>
                  <div className="social">
                    <a href="#">
                      <FaFacebook/>
                    </a>
                    <a href="#"><FaInstagram/></a>
                    <a href="#"><FaTwitter/></a>
                  </div>
                </div>

                <div className="col">
                  <h2>Comapny Info</h2>
                  <ul>
                    <li><a href="#">About Us</a></li>
                    <li><a href="#">Carrier</a></li>
                    <li><a href="#">We are hiring</a></li>
                    <li><a href="#">Blog</a></li>
                  </ul>
                </div> 

                <div className="col">
                  <h2>Features</h2>
                  <ul>
                   <li>Bussiness Marketing</li>
                   <li>User Analytics</li>
                   <li>Live Chat</li>
                   <li>Unlimiting Support</li>
                  </ul>
                </div> 

                 <div className="col">
                  <h2>Resources</h2>
                  <ul>
                   <li>IO & Android</li>
                   <li>Watchh a Demo</li>
                   <li>Customers</li>
                   <li>API</li>
                  </ul>
                </div> 
          </div>

        <div className="copyrigth">
          <p>$copy; 2026 | All right reserved made by {" "}
            <a href="#"><strong> Sohaila AbdElazeem</strong></a>  </p>
        </div>
        </div>
    </footer>
  )
}
