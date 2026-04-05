import PortalEditor from "./PortalEditor";

export default function PortalEditPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#2b221d]">Portal Editor</h1>
        <p className="mt-1 text-sm text-[#6d6157]">Customize your public page.</p>
      </div>
      <PortalEditor />
    </div>
  );
}
