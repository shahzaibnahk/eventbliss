import React, { useEffect, useState } from "react";
import PrimaryBtn from "../components/primaryBtn";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { updateReqStatus } from "../redux/actions/request";
import { updateProfile, updateProfilePicture } from "../redux/actions/profile";
import Loader from "./Loader";
import { loadUser } from "../redux/actions/auth";

const Profile = ({ user, isAuthenticated }) => {
  const [name, setName] = useState(isAuthenticated && user.name);
  const [email, setEmail] = useState(isAuthenticated && user.email);
  const [role, setRole] = useState(isAuthenticated && user.role);
  const dispatch = useDispatch();
  const { loading, error, message } = useSelector((state) => state.profile);
  const [avatar, setAvatar] = useState("")
  const changeImageHandler = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setAvatar(file);
    };
  };

  const submitAvatarHandler = async (e) => {
    e.preventDefault();

    const myForm = new FormData();

    myForm.append("file", avatar);

    await dispatch(updateProfilePicture(myForm));
    dispatch(loadUser());
  };

  useEffect(() => {
    if (message) {
      toast.success(message);
      dispatch({ type: "clearMessage" });
    }

    if (error) {
      toast.error(error);
      dispatch({ type: "clearError" });
    }
  }, [error, message]);
  const submitHandler = async (e) => {
    e.preventDefault();
    await dispatch(updateProfile(name, email));
    dispatch(loadUser());
  };

  return loading ? (
    <Loader />
  ) : (
    <section className="w-full flex justify-center items-center">
      <div className="content">
        <div className="profile-container h-[600px] bg-white rounded-lg flex overflow-hidden">
          <form
            className="col w-[30%] h-full p-[20px] flex flex-col gap-3"
            onSubmit={submitAvatarHandler}
          >
            <img
              className="w-full rounded-lg h-[75%] object-cover object-top"
              src={isAuthenticated && user.avatar.url}
              alt=""
            />
            <input
              type="file"
              className="inline"
              onChange={changeImageHandler}
            />
            <PrimaryBtn
              title={"Update Photo"}
              customStyling={"bg-crimson text-white"}
            />
          </form>

          <div className="col w-[70%] h-full p-[20px] flex items-center">
            <form
              action=""
              className="flex flex-col gap-3 w-full"
              onSubmit={submitHandler}
            >
              <h2>Profile</h2>
              <input
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input type="text" placeholder="Role" readOnly value={role} />
              <PrimaryBtn
                customStyling={"bg-crimson text-white"}
                title={"Update Profile"}
              />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
