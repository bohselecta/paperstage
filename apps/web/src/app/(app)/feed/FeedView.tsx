"use client";

import { useState } from "react";
import { Heart, MessageCircle, UserPlus, Flag, Send, Music, Link2, FileText, MessageSquare, Users } from "lucide-react";
import Link from "next/link";

const MAX_POST_LENGTH = 500;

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

  const remaining = MAX_POST_LENGTH - newPost.length;
  const overLimit = remaining < 0;

  return (
    <div className="mx-auto max-w-2xl">
      {/* Compose */}
      <div className="mb-6 rounded-[22px] border border-[#d8ccb8] bg-white/50 p-4">
        <textarea
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
          placeholder="Share something with the community…"
          rows={3}
          maxLength={MAX_POST_LENGTH}
          className="w-full resize-none bg-transparent text-sm leading-relaxed text-[#2b221d] outline-none placeholder:text-[#a89c90]"
        />
        <div className="mt-2 flex items-center justify-between">
          <div className="flex gap-2">
            <button className="rounded-full border border-[#d8ccb8] bg-white/40 px-3 py-1.5 text-xs text-[#6d6157] transition hover:bg-white/60">
              <Music className="mr-1 inline h-3 w-3" /> Attach work
            </button>
            <button className="rounded-full border border-[#d8ccb8] bg-white/40 px-3 py-1.5 text-xs text-[#6d6157] transition hover:bg-white/60">
              <Link2 className="mr-1 inline h-3 w-3" /> Add link
            </button>
          </div>
          <div className="flex items-center gap-3">
            {newPost.length > 0 && (
              <span className={`text-[10px] ${overLimit ? "text-red-500" : remaining < 50 ? "text-[#ffb55c]" : "text-[#a89c90]"}`}>
                {remaining}
              </span>
            )}
            <button
              onClick={handlePublish}
              disabled={!newPost.trim() || overLimit}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ff8fc7] px-4 py-1.5 text-xs font-medium text-[#2a231e] shadow-sm transition hover:translate-y-[-1px] disabled:opacity-50 disabled:hover:translate-y-0"
            >
              <Send className="h-3 w-3" /> Post
            </button>
          </div>
        </div>
      </div>

      {/* Feed */}
      {posts.length === 0 ? (
        <div className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-8 text-center">
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-[#8ddfd1]/15">
            <Users className="h-5 w-5 text-[#8ddfd1]" />
          </div>
          <h3 className="text-sm font-semibold text-[#2b221d]">Your feed is empty</h3>
          <p className="mt-1 text-xs leading-relaxed text-[#6d6157]">
            Follow other creators to see their updates here, or share something of your own to start the conversation.
          </p>
          <p className="mt-3 text-xs text-[#a89c90]">
            The feed shows posts from creators you follow and your own shares.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}

function PostCard({ post }: { post: FeedPost }) {
  const [liked, setLiked] = useState(post.liked);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [following, setFollowing] = useState(post.following);
  const [reportState, setReportState] = useState<"hidden" | "confirm" | "sent">("hidden");

  const kindIcons = {
    work_share: Music,
    text: FileText,
    link: Link2,
  };
  const KindIcon = kindIcons[post.kind];

  function toggleLike() {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  }

  function toggleFollow() {
    setFollowing((prev) => !prev);
  }

  function submitReport() {
    // In production, server action
    setReportState("sent");
    setTimeout(() => setReportState("hidden"), 2000);
  }

  return (
    <div className="rounded-[22px] border border-[#d8ccb8] bg-white/50 p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <Link
            href={`/${post.authorHandle}`}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#efe4d0] text-xs font-semibold text-[#6d6157]"
          >
            {post.authorName[0]?.toUpperCase()}
          </Link>
          <div>
            <Link href={`/${post.authorHandle}`} className="text-sm font-medium text-[#2b221d] hover:underline">
              {post.authorName}
            </Link>
            <div className="text-[10px] text-[#6d6157]">@{post.authorHandle} · {post.publishedAt}</div>
          </div>
        </div>
        {!following && (
          <button
            onClick={toggleFollow}
            className="inline-flex items-center gap-1 rounded-full border border-[#d8ccb8] px-2.5 py-1 text-[10px] text-[#6d6157] transition hover:border-[#ff8fc7]/40 hover:bg-white/60"
          >
            <UserPlus className="h-3 w-3" /> Follow
          </button>
        )}
      </div>

      {post.body && <p className="mt-3 text-sm leading-relaxed text-[#2b221d]">{post.body}</p>}

      {post.workTitle && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#d8ccb8] bg-[#efe4d0]/30 px-3 py-2.5">
          <KindIcon className="h-4 w-4 text-[#6d6157]" />
          <span className="text-sm font-medium text-[#2b221d]">{post.workTitle}</span>
        </div>
      )}

      <div className="mt-3 flex items-center gap-4">
        <button
          onClick={toggleLike}
          className={`inline-flex items-center gap-1 text-xs transition ${liked ? "text-[#ff8fc7]" : "text-[#6d6157] hover:text-[#ff8fc7]"}`}
        >
          <Heart className={`h-3.5 w-3.5 ${liked ? "fill-current" : ""}`} />
          {likeCount}
        </button>
        <Link href={`/post/${post.id}`} className="inline-flex items-center gap-1 text-xs text-[#6d6157] transition hover:text-[#2b221d]">
          <MessageCircle className="h-3.5 w-3.5" />
          {post.commentCount}
        </Link>
        <button
          onClick={() => setReportState(reportState === "hidden" ? "confirm" : "hidden")}
          className="ml-auto text-xs text-[#a89c90] transition hover:text-red-400"
          aria-label="Report"
        >
          <Flag className="h-3.5 w-3.5" />
        </button>
      </div>

      {reportState === "confirm" && (
        <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5">
          <p className="text-xs text-amber-800">Report this post as inappropriate?</p>
          <div className="mt-2 flex gap-2">
            <button
              onClick={submitReport}
              className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-medium text-amber-800 transition hover:bg-amber-200"
            >
              Yes, report
            </button>
            <button
              onClick={() => setReportState("hidden")}
              className="rounded-full px-3 py-1 text-[10px] text-amber-600 transition hover:bg-amber-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {reportState === "sent" && (
        <div className="mt-3 rounded-xl border border-[#8ddfd1]/30 bg-[#8ddfd1]/10 px-3 py-2.5">
          <p className="text-xs text-[#2b221d]">Report submitted. Thank you.</p>
        </div>
      )}
    </div>
  );
}
