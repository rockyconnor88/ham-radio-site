import './Sidebar.css';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar = ({activeTab, setActiveTab}: SidebarProps) : React.JSX.Element => {

  const tabs = ["Home", "Projects"];
  interface OnClickHandlerEvent extends React.MouseEvent<HTMLLIElement> {
    target: EventTarget & HTMLLIElement;
  }
  const onClickHandler = (event: OnClickHandlerEvent) => {
    event.preventDefault();
    setActiveTab(event.target.textContent);
  };

  const tabElements = tabs.map((tab) => (
    <li className={`nav-item ${activeTab === tab ? 'active' : ''}`} key={tab}
    onClick={onClickHandler}>
         {tab}
        </li>
  ));

  return (
    <aside >
      <h2 style={{ textAlign: 'center' }}>Links</h2>
      <ul style={{ listStyleType: 'none' }}>
       {tabElements}
        
      </ul>
    </aside>
  );
}