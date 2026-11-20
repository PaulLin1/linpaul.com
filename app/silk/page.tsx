import FolderList from "@/app/components/folder-list";

export default function Silk() {
  return (
    <>
      <h1 className="text-4xl font-sans text-black mb-5">
        Silk Portfolio
      </h1>
      <FolderList directory="content/silk" />
    </>
  );
}
