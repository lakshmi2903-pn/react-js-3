import Welcome from "./day2/task01";
import "./day2/task01.css";
import ClickCounter from "./day2/task010";
import ProfileCard from "./day2/task02";
import profilePic1 from "./assets/p1.jfif";
import profilePic2 from "./assets/p3.jfif";
import Counter from "./day2/task03";
import LiveClock from "./day2/task04";
import ToggleButton from "./day2/task05";
import TextInput from "./day2/task06";
import ColorSwitcher from "./day2/task07";
import FruitList from "./day2/task08";
import VisibilityToggle from "./day2/task09";
import CustomButton from "./day2/task011";
import CheckboxWarning from "./day2/task012";
import AgeCounter from "./day2/task013";
import LikeButton from "./day2/task014";
import Header from "./day2/task015";
import Footer from "./day2/footer";
import ConditionalImageDisplay from "./day2/task016";
import TimeBasedGreeting from "./day2/task017";
import StudentList from "./day2/task018";
import DelayedContent from "./day2/task019";
import CalculatorUI from "./day2/task020";
import TodoList from "./day2/task021";
import UserRegistrationForm from "./day2/task022";
import PasswordToggleInput from "./day2/task023";
import ProductFilter from "./day2/task024";
import CharacterCounterAlt from "./day2/task025";
import SimpleLoginForm from "./day2/task026";
import ThemeToggleApp from "./day2/task027";
import DynamicDropdown from "./day2/task028";
import FullTodoApp from "./day2/task029";
import TabSwitcher from "./day2/task030";
import Modal from "./day2/task031";
import StarRating from "./day2/task032";
import SimpleForm from "./day2/task033";
import Card from "./day2/task034";
import profileImg from "./assets/p1.jfif";
import profileImg1 from "./assets/headphone.jpg";
import ImageGallery from "./day2/task035";
import RenderCounter from "./day2/task036";
import Notification from "./day2/task037";
import RegistrationForm from "./day2/task038";
import FAQ from "./day2/task039";
import Dropdown from "./day2/task040";
import NotesApp from "./day2/task041";
import ShoppingCart from "./day2/task042";
import BMICalculator from "./day2/task043";
import MiniWeatherCard from "./day2/task044";
import TimerApp from "./day2/task045";
import FormWizardApp from "./day2/task046";
import FeedbackForm from "./day2/task047";
import SimpleDashboard from "./day2/task048";
import SimpleQuiz from "./day2/task049";
import LayoutWithSidebar from "./day2/task050";

function App() {
  const handleAlert = (msg) => alert(msg);
  const mainContentStyle = {
    padding: "40px",
    textAlign: "center",
    minHeight: "calc(10vh - 100px)", // Adjust height for header/footer size
  };
  const Navigation = () => (
    <nav>
      <ul>
        <li>Dashboard</li>
        <li>Profile</li>
        <li>Settings</li>
      </ul>
    </nav>
  );
  return (
    <div className="App">
      <h3>
        Task no 1: Create a React app that displays a welcome message using a
        component.
      </h3>
      <Welcome name="User" />
      <hr />
      <h3>
        Task no 2: Build a profile card component with name, role, and profile
        picture.
      </h3>
      <div style={{ display: "flex", gap: "20px", padding: "40px" }}>
        <ProfileCard
          name="Alexa "
          role="Frontend Developer"
          imageUrl={profilePic1}
        />
        <ProfileCard
          name="Johnny"
          role="UI/UX Designer"
          imageUrl={profilePic2}
        />
      </div>
      <hr />
      <h3>
        Task no 3:Create a counter app with Increment and Decrement
        buttons.{" "}
      </h3>
      <Counter />
      <hr />
      <h3>Task no 4: Show today’s date dynamically inside a component. </h3>
      <LiveClock />
      <hr />
      <h3>
        Task no 5: Build a button that toggles text between “ON” and “OFF”.
      </h3>
      <ToggleButton />
      <hr />
      <h3>
        Task no 6:Create a simple input field and display the typed text below
        it.{" "}
      </h3>
      <TextInput />
      <hr />
      <h3>
        Task no 7: Build a color switcher with 3 buttons (Red, Green, Blue).
      </h3>
      <ColorSwitcher />
      <hr />
      <h3>Task no 8: Display a list of fruits using an array and map().</h3>
      <FruitList />
      <hr />
      <h3>
        Task no 9: Create a component that shows different text based on a
        boolean state.
      </h3>
      <VisibilityToggle />
      <hr />
      <h3>Task no 10: Build a simple click counter that shows total clicks.</h3>
      <ClickCounter />
      <hr />

      <h3>
        Task no 11: Create a reusable Button component and use it in 3 places.
      </h3>

      <div
        style={{
          textAlign: "center",
          padding: "20px",
          border: "1px dashed #ccc",
        }}
      >
        <CustomButton
          label="Save Changes"
          onClick={() => handleAlert("Saved!")}
          color="#28a745"
        />

        <CustomButton
          label="Delete Account"
          onClick={() => handleAlert("Deleted!")}
          color="#dc3545"
        />

        <CustomButton
          label="Learn More"
          onClick={() => handleAlert("Redirecting...")}
          color="#17a2b8"
        />
      </div>
      <hr />
      <h3>
        Task no 12: Show a warning message only when a checkbox is checked.
      </h3>
      <CheckboxWarning />
      <hr />
      <h3>
        Task no 13:Create a component that displays user age and updates it on
        button click.{" "}
      </h3>
      <AgeCounter />
      <hr />
      <h3>
        Task no 14: Build a basic like button that increases count when clicked.
      </h3>
      <LikeButton />
      <hr />
      <h3>
        Task no 15:Create a header and footer component and reuse them in
        App.js.
      </h3>
      <Header />

      <main style={mainContentStyle}>
        <h2>Welcome to the Main Content Area</h2>
        <p>
          This is where all your other components and content will go, between
          the persistent header and footer.
        </p>
        {/* You can place all your previous tasks (Task 1 to 13) here */}
      </main>
      <Footer />
      <hr />
      <h3>Task no 16: Display an image conditionally using a button.</h3>
      <ConditionalImageDisplay />
      <hr />
      <h3>
        Task no 17:Build a simple greeting app that changes based on time
        (Morning/Evening).
      </h3>
      <TimeBasedGreeting />
      <hr />
      <h3>
        Task no 18: Create a list of students and display their names in an
        unordered list.
      </h3>
      <StudentList />
      <hr />
      <h3>
        Task no 19: Build a component that shows “Loading…” initially and text
        after 2 seconds.
      </h3>
      <DelayedContent />
      <hr />
      <h3>TAsk no 20: Create a simple calculator UI with buttons.</h3>
      <CalculatorUI />
      <hr />
      <h3>
        Task no 21: Build a todo list app with add and delete functionality.
      </h3>
      <TodoList />
      <hr />
      <h3>
        TAsk no 22:Create a form with name and email and display submitted
        values.{" "}
      </h3>
      <UserRegistrationForm />
      <hr />
      <h1>Task no 23:Build a password show/hide toggle input.</h1>
      <PasswordToggleInput />
      <hr />
      <h3>Task no 24: Create a search filter for a list of products.</h3>
      <ProductFilter />
      <hr />
      <h1>Task no 25: Build a character counter for a textarea.</h1>
      <CharacterCounterAlt />
      <hr />
      <h3>Task no 26: .Create a simple login form with basic validation.</h3>
      <SimpleLoginForm />
      <hr />
      <h3>Task o 27: Build a theme toggle app.</h3>
      <ThemeToggleApp />
      <hr />
      <h3>Task no 28: Create a dynamic dropdown and display selected value.</h3>
      <DynamicDropdown />
      <hr />

      <h3>Task no 29:Build a list where items can be marked as completed. </h3>
      <FullTodoApp />
      <hr />
      <h3>Task no 30: Create a simple tab switching interface.</h3>
      <TabSwitcher />
      <hr />
      <h3>
        Task no 31: Build a modal popup that opens and closes on button click.
      </h3>
      <Modal />
      <hr />
      <h3>TAsk no 32: Create a star rating component.</h3>
      <StarRating />
      <hr />
      <h1>
        Task no 33: Build a form that resets input values after submission.
      </h1>
      <SimpleForm />
      <hr />
      <h3>Task no 34:Create a reusable Card component for displaying data.</h3>
      <div style={{ display: "flex", gap: "20px" }}>
        {/* Example 1: A User Profile Card */}
        <Card title="Annie" imageUrl={profileImg}>
          <p>Software Engineer based in NYC.</p>
        </Card>

        {/* Example 2: A Product Card with an Action */}
        <Card
          title="Wireless Headphones"
          imageUrl={profileImg1}
          footerAction={() => alert("Added to cart!")}
        >
          <p>
            Price: <strong>$99.00</strong>
          </p>
          <ul>
            <li>Noise Cancelling</li>
            <li>20h Battery Life</li>
          </ul>
        </Card>
      </div>
      <hr />
      <h3>
        Task no 35:Build a simple image gallery with next/previous buttons.
      </h3>
      <ImageGallery />
      <hr />
      <h3>
        Task no 36: Create a component that counts how many times it re-renders.
      </h3>
      <RenderCounter />
      <hr />
      <h3>
        Task no 37:Build a notification alert that disappears after 3
        seconds.{" "}
      </h3>
      <Notification />
      <hr />
      <h3>
        Task no 38: Create a form that disables submit button until all fields
        are filled.
      </h3>
      <RegistrationForm />
      <hr />
      <h3>Task no 39: Build a simple FAQ accordion component.</h3>
      <FAQ />
      <hr />
      <h3>
        TAsk no 40:Create a dropdown menu that closes when an item is
        selected.{" "}
      </h3>
      <Dropdown />
      <hr />
      <h3>ask no 41: Build a simple notes app(add&delete notes).</h3>
      <NotesApp />
      <hr />
      <h3>Task no 42:Create a shopping cart UI with item count update. </h3>
      <ShoppingCart />
      <hr />
      <h3>Task no 43: .Build a BMI calculator UI using form inputs. </h3>
      <BMICalculator />
      <hr />
      <h3>Task no 44: Create a weather UI layout.</h3>
      <MiniWeatherCard />
      <hr />
      <h3>Task no 45:Build a timer app with Start and Stop buttons. </h3>
      <TimerApp />
      <hr />
      <h3>Task n0 46:Create a form wizard with 2 steps(Next/Back). </h3>
      <FormWizardApp />
      <hr />
      <h3>Task no 47: Build a feedback form with emoji selection</h3>
      <FeedbackForm />
      <hr />
      <h2>Task no 48: Create a simple dashboard with cards showing numbers.</h2>
      <SimpleDashboard />
      <hr />
      <h3>TAsk no 49:Build a quiz app with one question and options.</h3>
      <SimpleQuiz />
      <hr />
      <h3>
        Task no 50:Create a reusable layout component with sidebar and main
        content.
      </h3>
      <LayoutWithSidebar sidebarContent={<Navigation />}>
        {/* Everything here is rendered in the 'main' area (children prop) */}
        <h1>Welcome to the Dashboard</h1>
        <p>
          This is the primary content area, laid out next to the navigation.
        </p>
        {/* You could place other components like the StatCards or Quizzes here */}
      </LayoutWithSidebar>
    </div>
  );
}

export default App;
