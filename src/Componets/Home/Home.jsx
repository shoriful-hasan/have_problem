import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import auth from "../../Firebase/firebase.init";


const Home = () => {
    const provider = new GoogleAuthProvider()

    // console.log("Component Rendered")



    const handleGoogleLogin = () => {
        // alert('rose')
        console.log('my name is shoriful hasan')
    }




        //  signInWithPopup(auth,provider)
        //  .then((result)=>{
        //   console.log('the result are too',result);

        //  })
        //  .catch((error)=>{
        //   console.log('there have problems', error);

        //  })

        // alert('rose')
    // }


    return (
        <div>
            <h2>this are home components</h2>
            <button onClick={handleGoogleLogin}>Google</button>


        </div>
    );
};

export default Home;