import './loader.css'

/** Same font + text as NavBar: base64 segment = "Ayush Kapruwan" */
const signatureImageUrl =
  'https://see.fontimg.com/api/rf5/7BWnK/OWIxZDJiOTU1MThlNDNiMGFkZWQ3ZGUwMjU4MTllMWYub3Rm/QXl1c2ggS2FwcnV3YW4/brother-signature.png?r=fs&h=130&w=2000&fg=ff8000&bg=FFFFFF&tb=1&s=65'

const Myloader = () => {
  return (
    <div className="loader-container">
      <div className="loader-inner">
        <img
          src={signatureImageUrl}
          alt="Ayush Kapruwan"
          className="loader-signature"
        />
        <div className="loader-bar" aria-hidden />
      </div>
    </div>
  )
}

export default Myloader
