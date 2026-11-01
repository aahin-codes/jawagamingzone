import { useState } from 'react'
import './offers.css'

type Offer = {
    offerType: string;
    offerTitle: string;
    offerDescription: string;
    offerCode: string;
    offerDiscount: string;
    offerTimings: string;
}
const Offers = () => {

    const [chooseOffer, setChooseOffer] = useState("All")
    
    const choosingOffer = (offer:string) => {
        setChooseOffer(offer)
      }
    const WHATSAPP_NUMBER = '916380074107';
    const getClaimUrl = (offer: { offerTitle: string; offerCode: string; offerDiscount: string }) => {
    const message =`Hi Jawa Gaming Zone! I'd like to claim the "${offer.offerTitle}" offer (code: ${offer.offerCode}). Please share the available slots.`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

    const offersList = [
        {
            "offerType": 'Weekdays',
            "offerTitle": 'Weekdays Special',
            "offerDescription": 'On all bookings made on weekdays.',
            "offerCode": 'WKND',
            "offerDiscount": '20% off',
            "offerTimings": "Till month end"
        },
        {
            "offerType": 'Weekdays',
            "offerTitle": 'Happy Hours',
            "offerDescription": 'Book any console between 10AM and 2PM, Monday to Friday.',
            "offerCode": 'HAPPY10',
            "offerDiscount": '₹10 off/hr',
            "offerTimings": "10AM - 2PM"
        },
        {
            "offerType": 'Weekends',
            "offerTitle": 'Weekend Combo',
            "offerDescription": 'Book 3 hours on Saturday or Sunday and get the 4th hour free.',
            "offerCode": 'WKND4',
            "offerDiscount": '1 hr free',
            "offerTimings": "Sat & Sun"
        },
        {
            "offerType": 'Games',
            "offerTitle": 'Racing Sim Lap Deal',
            "offerDescription": 'Book a full 1-hour session on the PXN V99 racing simulator.',
            "offerCode": 'RACE15',
            "offerDiscount": '15% off',
            "offerTimings": "All days"
        },
        {
            "offerType": 'Games',
            "offerTitle": 'Retro PS2 Hour',
            "offerDescription": 'Relive the classics with a 2-hour PS2 session at a flat price.',
            "offerCode": 'RETRO2',
            "offerDiscount": '₹80 for 2 hrs',
            "offerTimings": "All days"
        },
        {
            "offerType": 'Multiplayer',
            "offerTitle": 'Squad Deal',
            "offerDescription": 'Bring 4 or more friends and play multiplayer on any PS4 or PS5 station.',
            "offerCode": 'SQUAD4',
            "offerDiscount": '10% off',
            "offerTimings": "Min 4 players"
        }
    ]
   const filteredOffers = chooseOffer === "All" ? offersList : offersList.filter(offer => offer.offerType === chooseOffer);
    return (
        <section className='offers'>
            <div className="o-wrapper">
                <small>Offers</small>
                <h1>
                    <span>Play more<span className="dot"></span></span>
                    <br />
                    <span>Pay less<span className="dot"></span></span>
                </h1>
                <p>Show the offer at the counter and we apply it. One offer per booking.</p>
                <div className="offers-cta">
                    <button className={chooseOffer === "All" ? "active" : ""} onClick={() => choosingOffer("All")}>All</button>
                    <button className={chooseOffer === "Weekdays" ? "active" : ""} onClick={() => choosingOffer("Weekdays")}>Weekdays</button>
                    <button className={chooseOffer === "Weekends" ? "active" : ""} onClick={() => choosingOffer("Weekends")}>Weekends</button>
                    <button className={chooseOffer === "Games" ? "active" : ""} onClick={() => choosingOffer("Games")}>Games</button>
                    <button className={chooseOffer === "Multiplayer" ? "active" : ""} onClick={() => choosingOffer("Multiplayer")}>Multiplayer</button>
                </div>
                <div className="offer-cards">
                    {
                       filteredOffers.map((offer) => (<div className="o-card" key={offer.offerTitle}>
                        <div className="small">
                            <span>{offer.offerType}</span>
                            <span>{offer.offerTimings}</span>
                        </div>
                        <h2>{offer.offerDiscount}</h2>
                        <div className="offer-title">{offer.offerTitle}</div>
                        <p>{offer.offerDescription}</p>
                        <div className="offer-cta">
                            <span>{offer.offerCode}</span>
                            <a href={getClaimUrl(offer)} target="_blank" rel="noreferrer">Claim</a>
                        </div>
                    </div>))
                    }
                </div>
            </div>
        </section>
    )
}

export default Offers