import React from 'react';
import {Link} from 'react-router-dom';

export const staticHosting=import.meta.env.VITE_STATIC_HOST==='github-pages';

export function StaticServiceNotice({service}){
 const guestbook=service==='guestbook';
 return <section className="section wrap"><Link to="/" className="project-link">← Home</Link><header className="section-heading"><div><span className="section-label">PORTFOLIO / STATIC EDITION</span><h1>{guestbook?'Guestbook':'Analytics'}<span>.</span></h1></div></header><div className="glass" role="status"><h2>{guestbook?'Visitor messages are offline.':'Live traffic reporting is offline.'}</h2><p>{guestbook?'This free static site cannot store or moderate messages. You can still reach me through the contact page.':'This free static site does not collect or store page-view counts. No estimated or fabricated visitor data is shown.'} The original Node-powered feature remains available when the portfolio is hosted with its backend.</p><Link className="btn btn-outline" to={guestbook?'/contact':'/projects'}>{guestbook?'Contact me →':'Explore projects →'}</Link></div></section>
}
