// import { useState } from "react";   
// import useStore from "../../zustand/store"; 

// export default function CloudinaryUpload () {
//     const [ fileUrl, setFileUrl] = stateState ("");
//     const addUploadedFile = useStore((state) => state.addUploadedFile);

//     const handleUpload = async (event) => {
//         const file = event.target.files[0];
//         if (!file) return;

//         const formData = new FormData();
//         formData.append("file", file);

//         try {
//             const res = await fetch("/api/cloudinary/upload", {
//                 method: "POST",
//                 body: formData,
//             });
//             const data = await res.json();
//         }
    
//     }
// }