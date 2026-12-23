# Progress on every device

Megan's devices share one file, `progress.json`, in a **private** GitHub repository. There is no server and no new account. She never needs a GitHub login: each device gets a key that can only open that one repository.

## Set it up (once, about 5 minutes)

1. **Make the private repository.** [Create megan-progress](https://github.com/new?name=megan-progress&visibility=private). Check that **Private** is selected, leave everything else alone, and press **Create repository**.
2. **Make the key.** [Open the key form](https://github.com/settings/personal-access-tokens/new?name=Megan+progress+sync&description=Lets+the+A%26P+Tutor+save+progress&expires_in=none&contents=write).
   - **Repository access:** choose **Only select repositories**, then pick only `megan-progress`. This matters most: it is what limits the key.
   - **Permissions:** **Contents** should say **Read and write**. (Metadata: Read-only is added by GitHub.)
   - Press **Generate token** and copy it.
3. **Connect the first device.** In the tutor, open **Me > My devices > First-time setup**. Enter `your-github-name/megan-progress` and paste the key.
4. **Connect the others.** On the connected device press **Add another device**. Scan the square with the other device's camera, or send the link.

**iPhone and iPad:** a home screen app keeps its own storage, separate from Safari. Open the tutor from its icon, go to **Me**, and paste the link there.

## How it behaves

- It syncs when the app opens, when she comes back to it, about 30 seconds after she answers something, and when she leaves the app.
- It works offline. Changes wait on the device and merge later.
- Devices are **merged**, not overwritten. The latest answer to each card or question wins; finished lessons and quiz results add up.
- Theme, text size, voice and reading speed stay separate on each device.
- **Reset progress** resets every connected device.
- Every save is a commit in the private repository, so an older copy can be recovered from its history.

## Safety

- Anyone holding the link or key can read and change her study progress, and anything else put in that repository. They cannot reach other repositories or the GitHub account. Keep nothing else in it.
- **Lost device, or a link sent to the wrong person:** delete the key under [GitHub token settings](https://github.com/settings/personal-access-tokens), make a new one, and connect each device again. No progress is lost.
- The key is stored in the browser on each device. Other pages on `rezurx.github.io` share that storage, so only publish pages you trust there.
- Never commit the key or a connect link to this public repository.
- GitHub removes keys that go unused for a year.
