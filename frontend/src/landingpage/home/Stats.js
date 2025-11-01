import React from 'react';

function Stats() {
    return ( 
        <div className='container p-5'>
        <div className='row p-5'>
            <div className='col-6 p-5'>
                <h3 className='fs-2 mb-5'>Trust with confiedence</h3>
                <h4 className='fs-4'>Customer-first always</h4>
                <p className='text-muted'>That's why 1.3+ crore customers trust Zerodha with 3.5+ lakh crores worth of equity investments.</p>

                <h4 className='fs-4'>No spam or gimmicks</h4>
                <p className='text-muted'>No gimmicks, spam,"gamification", or annoying push notifications. High qulity apps that you use at your pace, the way you like.</p>

                <h4 className='fs-4'>The Zerodha universe</h4>
                <p className='text-muted'>Not just an app, but a whole ecosystem.Our investements in 30+ fintech startups offer you tailored services specific to you needs</p>

                <h4 className='fs-4'>Do better with money</h4>
                <p className='text-muted'>With initiatives like Nudge and kill Switch, we dont just facilitate transction, but actively help you do better with your money.</p>
            </div>


            <div className='col-6 p-5'>
                <img src='media/images/ecosystem.png' style={{width:'100%', height:'90%'}}/>
                <div className='text-center'>
                    <a href='' className='mx-5' style={{textDecoration:"none"}}>Explore our products <i class="fa-solid fa-arrow-right-long"></i></a>
                    <a href=''style={{textDecoration:"none"}}>Try Kite demo <i class="fa-solid fa-arrow-right-long"></i></a>
                </div>
            </div>
        </div>
        </div>
     );
}

export default Stats;