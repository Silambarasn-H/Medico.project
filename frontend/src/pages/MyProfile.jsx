import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { LucideEdit, LucideSave, LucideCamera } from 'lucide-react'
import axios from 'axios'
import { toast } from 'react-toastify'

const MyProfile = () => {

  const { userData, setUserData, token, backendUrl, loadUserProfileData } = useContext(AppContext)
  const [isEdit, setIsEdit] = useState(false)
  const [image, setImage] = useState(false)

  const updateUserProfileData = async () => {
    try {
      const formData = new FormData()
      formData.append('name', userData.name)
      // I would add more fields here if the model supported them, 
      // but for now I'll just update the name and image as per simple schema

      if (image) formData.append('image', image)

      const { data } = await axios.post(backendUrl + '/api/auth/profile-update', formData, { headers: { Authorization: `Bearer ${token}` } })
      if (data) {
        toast.success("Profile updated successfully")
        await loadUserProfileData()
        setIsEdit(false)
        setImage(false)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  return userData && (
    <div className='max-w-lg flex flex-col gap-2 text-sm'>

      {
        isEdit
          ? <label htmlFor="image">
            <div className='inline-block relative cursor-pointer'>
              <img className='w-36 rounded opacity-75' src={image ? URL.createObjectURL(image) : userData.image} alt="" />
              <LucideCamera className='absolute bottom-12 right-12 w-10 h-10 text-white' />
            </div>
            <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden />
          </label>
          : <img className='w-36 rounded' src={userData.image} alt="" />
      }

      {
        isEdit
          ? <input className='bg-gray-50 text-3xl font-medium max-w-60 mt-4 outline-none' type="text" value={userData.name} onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))} />
          : <p className='font-medium text-3xl text-neutral-800 mt-4'>{userData.name}</p>
      }

      <hr className='bg-zinc-400 h-[1px] border-none' />
      <div>
        <p className='text-neutral-500 underline mt-3'>CONTACT INFORMATION</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
          <p className='font-medium'>Email id:</p>
          <p className='text-blue-500'>{userData.email}</p>
          <p className='font-medium'>Phone:</p>
          {isEdit ? <input className='bg-gray-100 max-w-52' type="text" value="000-000-0000" readOnly /> : <p className='text-blue-400'>000-000-0000</p>}
        </div>
      </div>

      <div className='mt-10'>
        {
          isEdit
            ? <button className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all flex items-center gap-2' onClick={updateUserProfileData}><LucideSave size={18}/> Save Information</button>
            : <button className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all flex items-center gap-2' onClick={() => setIsEdit(true)}><LucideEdit size={18}/> Edit Profile</button>
        }
      </div>

    </div>
  )
}

export default MyProfile
