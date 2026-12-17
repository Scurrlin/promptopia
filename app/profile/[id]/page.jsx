"use client";

import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";

import Profile from "@components/Profile";

const capitalizeName = (string) => {
  if (!string) return "";
  return string.charAt(0).toUpperCase() + string.slice(1);
};

const UserProfile = () => {
  const { id } = useParams();
  const searchParams = useSearchParams();
  const userName = capitalizeName(searchParams.get("name"));

  const [userPosts, setUserPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const response = await fetch(`/api/users/${id}/posts`);
      const data = await response.json();

      setUserPosts(data);
    };

    if (id) fetchPosts();
  }, [id]);

  return (
    <Profile
      name={`${userName}'s`}
      desc={`Welcome to ${userName}'s personal profile page. Explore their exceptional prompts and enhance your AI workflow!`}
      data={userPosts}
    />
  );
};

export default UserProfile;