import React, { useState, useEffect } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaEdit,
  FaSave,
  FaTimes,
  FaCamera,
  FaUserCircle,
  FaBirthdayCake,
  FaWeight,
  FaRuler,
  FaBullseye,
  FaCalendarAlt,
} from "react-icons/fa";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import axios from "axios";
import { useNavigate } from "react-router";

const Profile = () => {
  const { user, updateUserInfo } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    fetchUserProfile();
  }, [user?.email]);

  const fetchUserProfile = async () => {
    if (!user?.email) return;

    try {
      setLoading(true);
      const response = await axiosSecure.get(`/users/profile/${user.email}`);
      const data = response.data;
      setProfileData(data);

      // Set form values
      setValue("displayName", data.displayName || user.displayName || "");
      setValue("email", data.email || user.email || "");
      setValue("phone", data.phone || "");
      setValue("dateOfBirth", data.dateOfBirth || "");
      setValue("address", data.address || "");
      setValue("bio", data.bio || "");
      setValue("height", data.height || "");
      setValue("weight", data.weight || "");
      setValue("fitnessGoals", data.fitnessGoals || "");
      setValue("emergencyContact", data.emergencyContact || "");
      setValue("medicalConditions", data.medicalConditions || "");
      setValue("preferredWorkoutTime", data.preferredWorkoutTime || "");
    } catch (error) {
      console.error("Error fetching profile:", error);
      // If profile doesn't exist, create default values
      setProfileData({
        displayName: user?.displayName || "",
        email: user?.email || "",
        photoURL: user?.photoURL || "",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const uploadImageToImgBB = async (file) => {
    const formData = new FormData();
    formData.append("image", file); // imgBB expects the field to be "image"

    try {
      const response = await axios.post(
        `https://api.imgbb.com/1/upload?key=${
          import.meta.env.VITE_IMGBB_API_KEY
        }`,
        formData
      );
      const data = response.data;
      return data.data.url;
    } catch (error) {
      console.error("Error uploading image to imgBB:", error);
      throw error;
    }
  };

  const onSubmit = async (data) => {
    try {
      setLoading(true); // Add this to show loading during the entire process
      let photoURL = profileData?.photoURL;

      // Upload new image if selected
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput?.files[0]) {
        try {
          photoURL = await uploadImageToImgBB(fileInput.files[0]);
        } catch (error) {
          console.error("Image upload failed:", error);
          Swal.fire({
            icon: "warning",
            title: "Image Upload Failed",
            text: "Profile will be updated without the new image.",
          });
        }
      }

      const profileUpdateData = {
        ...data,
        photoURL,
        updatedAt: new Date().toISOString(),
      };

      // Update profile in database
      await axiosSecure.patch(
        `/users/profile/${user.email}`,
        profileUpdateData
      );

      // Update Firebase profile if display name or photo changed
      if (data.displayName !== user.displayName || photoURL !== user.photoURL) {
        await updateUserInfo(data.displayName, photoURL);
      }

      setProfileData({ ...profileData, ...profileUpdateData });
      setIsEditing(false);
      setPreviewImage(null);

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Profile updated successfully",
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Error updating profile:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to update profile. Please try again.",
      });
    } finally {
      navigate(0);
      setLoading(false); // Add this to stop loading after everything is complete
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setPreviewImage(null);
    reset();
    fetchUserProfile(); // Reset form to original values
  };

  const calculateAge = (dateOfBirth) => {
    if (!dateOfBirth) return null;
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="flex items-center gap-3">
          <div className="loading loading-spinner loading-lg text-primary"></div>
          <span className="text-lg">Loading profile...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 to-base-200 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-base-content">My Profile</h1>
            <p className="text-base-content/60 mt-2">
              Manage your personal information and preferences
            </p>
          </div>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="btn btn-primary flex items-center gap-2"
            >
              <FaEdit /> Edit Profile
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleSubmit(onSubmit)}
                disabled={isSubmitting}
                className="btn btn-success flex items-center gap-2"
              >
                {isSubmitting ? (
                  <div className="loading loading-spinner loading-xs"></div>
                ) : (
                  <FaSave />
                )}
                Save Changes
              </button>
              <button
                onClick={handleCancel}
                className="btn btn-outline flex items-center gap-2"
              >
                <FaTimes /> Cancel
              </button>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Profile Picture Section */}
          <div className="bg-base-100 rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <FaCamera className="text-primary" />
              Profile Picture
            </h2>

            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-full overflow-hidden bg-base-200 flex items-center justify-center">
                  {previewImage || profileData?.photoURL ? (
                    <img
                      src={previewImage || profileData?.photoURL}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <FaUserCircle className="text-6xl text-base-content/30" />
                  )}
                </div>
                {isEditing && (
                  <label className="absolute bottom-0 right-0 btn btn-sm btn-circle btn-primary cursor-pointer">
                    <FaCamera className="text-xs" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  {watch("displayName") || "Update your name"}
                </h3>
                <p className="text-base-content/60">
                  {profileData?.email || user?.email}
                </p>
                {isEditing && (
                  <p className="text-sm text-base-content/50 mt-2">
                    Click the camera icon to update your profile picture
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="bg-base-100 rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <FaUser className="text-primary" />
              Personal Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name *
                </label>
                {isEditing ? (
                  <input
                    {...register("displayName", {
                      required: "Name is required",
                    })}
                    className="input input-bordered w-full"
                    placeholder="Enter your full name"
                  />
                ) : (
                  <p className="p-3 bg-base-200 rounded-lg">
                    {profileData?.displayName || "Not provided"}
                  </p>
                )}
                {errors.displayName && (
                  <p className="text-error text-sm mt-1">
                    {errors.displayName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <FaEnvelope className="inline mr-1" />
                  Email Address
                </label>
                <p className="p-3 bg-base-200 rounded-lg text-base-content/60">
                  {profileData?.email || user?.email}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <FaPhone className="inline mr-1" />
                  Phone Number
                </label>
                {isEditing ? (
                  <input
                    {...register("phone")}
                    type="tel"
                    className="input input-bordered w-full"
                    placeholder="Enter your phone number"
                  />
                ) : (
                  <p className="p-3 bg-base-200 rounded-lg">
                    {profileData?.phone || "Not provided"}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <FaBirthdayCake className="inline mr-1" />
                  Date of Birth
                </label>
                {isEditing ? (
                  <input
                    {...register("dateOfBirth")}
                    type="date"
                    className="input input-bordered w-full"
                  />
                ) : (
                  <p className="p-3 bg-base-200 rounded-lg">
                    {profileData?.dateOfBirth ? (
                      <>
                        {new Date(profileData.dateOfBirth).toLocaleDateString()}
                        {calculateAge(profileData.dateOfBirth) && (
                          <span className="text-sm text-base-content/60 ml-2">
                            (Age: {calculateAge(profileData.dateOfBirth)})
                          </span>
                        )}
                      </>
                    ) : (
                      "Not provided"
                    )}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">
                  <FaMapMarkerAlt className="inline mr-1" />
                  Address
                </label>
                {isEditing ? (
                  <textarea
                    {...register("address")}
                    className="textarea textarea-bordered w-full"
                    rows="2"
                    placeholder="Enter your address"
                  />
                ) : (
                  <p className="p-3 bg-base-200 rounded-lg">
                    {profileData?.address || "Not provided"}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Bio</label>
                {isEditing ? (
                  <textarea
                    {...register("bio")}
                    className="textarea textarea-bordered w-full"
                    rows="3"
                    placeholder="Tell us about yourself..."
                  />
                ) : (
                  <p className="p-3 bg-base-200 rounded-lg">
                    {profileData?.bio || "Not provided"}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Fitness Information */}
          <div className="bg-base-100 rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <FaBullseye className="text-primary" />
              Fitness Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  <FaRuler className="inline mr-1" />
                  Height (cm)
                </label>
                {isEditing ? (
                  <input
                    {...register("height")}
                    type="number"
                    className="input input-bordered w-full"
                    placeholder="Enter your height"
                  />
                ) : (
                  <p className="p-3 bg-base-200 rounded-lg">
                    {profileData?.height
                      ? `${profileData.height} cm`
                      : "Not provided"}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <FaWeight className="inline mr-1" />
                  Weight (kg)
                </label>
                {isEditing ? (
                  <input
                    {...register("weight")}
                    type="number"
                    step="0.1"
                    className="input input-bordered w-full"
                    placeholder="Enter your weight"
                  />
                ) : (
                  <p className="p-3 bg-base-200 rounded-lg">
                    {profileData?.weight
                      ? `${profileData.weight} kg`
                      : "Not provided"}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">
                  Fitness Goals
                </label>
                {isEditing ? (
                  <textarea
                    {...register("fitnessGoals")}
                    className="textarea textarea-bordered w-full"
                    rows="3"
                    placeholder="What are your fitness goals?"
                  />
                ) : (
                  <p className="p-3 bg-base-200 rounded-lg">
                    {profileData?.fitnessGoals || "Not provided"}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <FaCalendarAlt className="inline mr-1" />
                  Preferred Workout Time
                </label>
                {isEditing ? (
                  <select
                    {...register("preferredWorkoutTime")}
                    className="select select-bordered w-full"
                  >
                    <option value="">Select preferred time</option>
                    <option value="morning">
                      Morning (6:00 AM - 12:00 PM)
                    </option>
                    <option value="afternoon">
                      Afternoon (12:00 PM - 6:00 PM)
                    </option>
                    <option value="evening">
                      Evening (6:00 PM - 10:00 PM)
                    </option>
                    <option value="flexible">Flexible</option>
                  </select>
                ) : (
                  <p className="p-3 bg-base-200 rounded-lg">
                    {profileData?.preferredWorkoutTime || "Not provided"}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Emergency & Medical Information */}
          <div className="bg-base-100 rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <FaPhone className="text-primary" />
              Emergency & Medical Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Emergency Contact
                </label>
                {isEditing ? (
                  <input
                    {...register("emergencyContact")}
                    className="input input-bordered w-full"
                    placeholder="Emergency contact name and number"
                  />
                ) : (
                  <p className="p-3 bg-base-200 rounded-lg">
                    {profileData?.emergencyContact || "Not provided"}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Medical Conditions
                </label>
                {isEditing ? (
                  <textarea
                    {...register("medicalConditions")}
                    className="textarea textarea-bordered w-full"
                    rows="2"
                    placeholder="Any medical conditions or allergies"
                  />
                ) : (
                  <p className="p-3 bg-base-200 rounded-lg">
                    {profileData?.medicalConditions || "None specified"}
                  </p>
                )}
              </div>
            </div>
          </div>
        </form>

        {/* Profile Stats */}
        <div className="bg-base-100 rounded-lg shadow-md p-6 mt-8">
          <h2 className="text-2xl font-semibold mb-6">Profile Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="stat bg-base-200 rounded-lg">
              <div className="stat-figure text-primary">
                <FaCalendarAlt className="text-2xl" />
              </div>
              <div className="stat-title">Member Since</div>
              <div className="stat-value text-lg">
                {user?.metadata?.creationTime
                  ? new Date(user.metadata.creationTime).toLocaleDateString()
                  : "Recently"}
              </div>
            </div>

            <div className="stat bg-base-200 rounded-lg">
              <div className="stat-figure text-secondary">
                <FaUser className="text-2xl" />
              </div>
              <div className="stat-title">Profile Completion</div>
              <div className="stat-value text-lg">
                {Math.round(
                  (Object.values(profileData || {}).filter(
                    (val) => val && val !== ""
                  ).length /
                    12) *
                    100
                )}
                %
              </div>
            </div>

            <div className="stat bg-base-200 rounded-lg">
              <div className="stat-figure text-accent">
                <FaBullseye className="text-2xl" />
              </div>
              <div className="stat-title">Account Status</div>
              <div className="stat-value text-lg">Active</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
