export default function Card({ title, text }) {
  return <>
   <div className="carte">
   <span></span>
            <div className="content">
              <h4 className="text-uppercase fw-bold">{title} </h4>
              <p>{text}</p>
              </div>
    </div>
  </>
}