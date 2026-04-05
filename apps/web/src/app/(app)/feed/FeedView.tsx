"use client";

import { useState } from "react";
import { Heart, MessageCircle, UserPlus, Flag, Send, Music, Link2, FileText } from "lucide-react";

interface FeedPost {
  id: string;
  authorHandle: string;
  authorName: string;
  kind: "work_share" | "text" | "link";
  body: string | null;
  workTitle: string | null;
  publishedAt: string;
  likeCount: number;
  commentCount: number;
  liked: boolean;
  following: boolean;
}

export default function FeedView() {
  const [newPost, setNewPost] = useState("");
  const [posts] = useState<FeedPost[]>([]);

  function handlePublish() {
    if (!newPost.trim()) return;
    // In production, creates a post via server action
    setNewPost("");
  }

  const kindIcons = {
    work_share: Music,
    text: FileText,
    link: Link2,
  };

  return (
    <div className="mx-auto max-w-2xl">
      {/* Compose */}
      <div className="mb-6 rounded-[22px] border border-[#d8ccb8] bg-white/50 p-4">
        <textarea
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          placeholder="Share something with the community…"
          rows={3}
          className="w-full resize-none bg-transparent text-sm text-[#2b221d] outline-none"
        />
        <div className="mt-2 flex items-center justify-between">
          <div className="flex gap-2">
            <button className="rounded-full border border-[#d8ccb8] bg-white/40 px-3 py-1 text-xs text-[#6d6157] hover:bg-white/60">
              Attach work
            </button>
            <button className="rounded-full border border-[#d8ccb8] bg-white/40 px-3 py-1 text-xs text-[#6d6157] hover:bg-white/60">
              Add link
            </button>
          </div>
          <button
            onClick={handlePublish}
            disabled={!newPost.trim()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#ff8fc7] px-4 py-1.5 text-xs font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px] disabled:opacity-50"
          >
            <Send className="h-3 w-3" /> Post
          </button>
        </div>
      </div>

      {/* Feed */}
      {posts.length === 0 ? (
        <div className="rounded-[22px] border border-dashed border-[#d8ccb8] bg-white/30 px-6 py-16 text-center">
          <MessageCircle className="mx-auto h-6 w-6 text-[#d8ccb8]" />
          <p className="mt-3 text-sm text-[#6d6157]">The feed is quiet for now.</p>
          <p className="mt-1 text-xs text-[#6d6157]">
            Follow creators and share your work to see posts here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => {
            const KindIcon = kindIcons[post.kind];
            return (
              <PostCard key={post.id} post={post} KindIcon={KindIcon} />
            );
          })}
        </div>
      )}
    </div>
  );
}

function PostCard({ post, KindIcon }: { post: FeedPost; KindIcon: typeof Music }) {
  const [liked, setLiked] = useState(post.liked);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [following, setFollowing] = useState(post.following);
  const [showReport, setShowReport] = useState(false);

  function toggleLike() {
    // In production, server action
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  }

  function toggleFollow() {
    // In production, server action
    setFollowing((prev) => !prev);
  }

  return (
    <div className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-[#efe4d0]" />
          <div>
            <a href={`/${post.authorHandle}`} className="text-sm font-medium text-[#2b221d] hover:underline">
              {post.authorName}
            </a>
            <div className="text-[10px] text-[#6d6157]">@{post.authorHandle} · {post.publishedAt}</div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {!following && (
            <button
              onClick={toggleFollow}
              className="inline-flex items-center gap-1 rounded-full border border-[#d8ccb8] px-2.5 py-1 text-[10px] text-[#6d6157] hover:bg-white/60"
            >
              <UserPlus className="h-3 w-3" /> Follow
            </button>
          )}
        </div>
      </div>

      {post.body && <p className="mt-3 text-sm text-[#2b221d]">{post.body}</p>}

      {post.workTitle && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#d8ccb8] bg-[#efe4d0]/40 px-3 py-2">
          <KindIcon className="h-4 w-4 text-[#6d6157]" />
          <span className="text-sm font-medium text-[#2b221d]">{post.workTitle}</span>
        </div>
      )}

      <div className="mt-3 flex items-center gap-4">
        <button
          onClick={toggleLike}
          className={`inline-flex items-center gap-1 text-xs ${liked ? "text-[#ff8fc7]" : "text-[#6d6157]"} hover:text-[#ff8fc7]`}
        >
          <Heart className={`h-3.5 w-3.5 ${liked ? "fill-current" : ""}`} />
          {likeCount > 0 && likeCount}
        </button>
        <a href={`/post/${post.id}`} className="inline-flex items-center gap-1 text-xs text-[#6d6157] hover:text-[#2b221d]">
          <MessageCircle className="h-3.5 w-3.5" />
          {post.commentCount > 0 && post.commentCount}
        </a>
        <button
          onClick={() => setShowReport(!showReport)}
          className="ml-auto text-xs text-[#6d6157] hover:text-red-500"
        >
          <Flag className="h-3.5 w-3.5" />
        </button>
      </div>

      {showReport && (
        <div className="mt-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2">
          <p className="text-xs text-red-700">Report this post?</p>
          <div className="mt-1 flex gap-2">
            <button className="rounded-full bg-red-100 px-3 py-1 text-[10px] font-medium text-red-700 hover:bg-red-200">
              Report
            </button>
            <button
              onClick={() => setShowReport(false)}
              className="rounded-full px-3 py-1 text-[10px] text-red-600 hover:bg-red-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
