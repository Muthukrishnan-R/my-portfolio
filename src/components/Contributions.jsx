import { GitHubCalendar } from "react-github-calendar";

const theme = {
  dark: ["#1b1826", "#3b2a5c", "#6a3fa8", "#9a5cf0", "#c79bff"],
};

export default function Contributions({ username }) {
  return (
    <GitHubCalendar
      username={username}
      colorScheme="dark"
      theme={theme}
      blockSize={13}
      blockMargin={4}
      fontSize={14}
      errorMessage="Couldn't load GitHub contributions right now."
    />
  );
}
