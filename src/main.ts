import './styles/styles.scss';

const homePage = document.querySelector<HTMLElement>('#home-page');
const settingsPage = document.querySelector<HTMLElement>('#settings-page');
const playButton = document.querySelector<HTMLButtonElement>(
  '#home-page button'
);

if (homePage && settingsPage && playButton) {
  playButton.addEventListener('click', () => {
    homePage.hidden = true;
    settingsPage.hidden = false;
  });
}
