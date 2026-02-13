import NavItem from "@/components/NavItem";

function Header() {
  return (
    <>
      <div className="flex bg-white h-[12vh] items-center pl-8">
        <div className="w-1/4">
          <p>This is the icon</p>
        </div>
        <div className="flex w-1/2 flex-row justify-around font-bold">
          <NavItem>About</NavItem>
          <NavItem>Products</NavItem>
          <NavItem>Quality</NavItem>
          <NavItem>Careers</NavItem>
          <NavItem>Contacts</NavItem>
        </div>
      </div>
    </>
  );
}

export default Header;
