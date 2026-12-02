# Tagging Terps Racing photos: step-by-step guide

This guide is for any Terps Racing member who wants to help tag the team's photos. You don't
need any coding experience. Plan on about 30 minutes for the one-time setup (most of it is
downloading); after that, starting a tagging session takes a minute.

**What tagging does:** you label each photo with what's in it (the car, the event, the people,
the shop). The website uses those labels to choose which photos go where. Your tags are saved
in a small file in the website's code, and you send that file to GitHub when you're done.

**How it fits together:** the photos themselves never go into the website's code. Everyone
downloads the team's **Pictures/Videos** folder from Google Drive to their own computer, and the
tagging tool remembers each photo by where it sits *inside* that folder, for example
`Pictures-Videos/Comp 2026/Car Photos/Accel/Export (199 of 621).jpg`. As long as nobody renames
or moves files inside the folder, everyone's tags line up.

---

## Part 1: One-time setup

### 1. Install two programs

1. **Node.js**: runs the tagging tool. Go to <https://nodejs.org>, download the version marked
   **LTS**, and run the installer with all the default options.
2. **GitHub Desktop**: downloads the website's code and sends your tags back. Go to
   <https://desktop.github.com>, install it, and sign in with your GitHub account (create one
   for free at <https://github.com> if you don't have one).

Then send your GitHub username to Brennen (Campus Coders Crew) so he can give you access
to the `campuscoderscrew/terps-racing` project.

### 2. Download the website's code ("clone the repo")

1. Open **GitHub Desktop**.
2. Click **File → Clone repository…**, then the **URL** tab.
3. Paste `https://github.com/campuscoderscrew/terps-racing`.
4. Under **Local path**, pick where to put it (your Documents folder is fine). Click **Clone**.

You now have a `terps-racing` folder on your computer.

### 3. Download the photos

1. Open the Pictures/Videos folder on Google Drive:
   <https://drive.google.com/drive/folders/1hOpwuPMRi7XTghhSTRUftaneJw0bqTbF>
   (sign in with the Google account Rayan shared it with).
2. At the top, click the folder name **Pictures/Videos** → **Download**. Google zips it up.
   Because the folder is large, it usually arrives as **several zip files** (names ending in
   `-001`, `-002` and so on). Wait until all of them have finished downloading.
3. Make a new, empty folder called **`Pictures-Videos`** somewhere with plenty of space, such as
   `Documents\Pictures-Videos`.
4. Open each zip file in turn. Inside you'll see folders like `Comp 2026` and `Pitt Shootout 2026`
   (possibly inside one more folder). Copy **those** folders into your `Pictures-Videos` folder. When
   Windows asks whether to merge folders with the same name, choose **Yes**.

When you're done, opening `Pictures-Videos` should show `Comp 2026`, `Pitt Shootout 2026`, `Merch`,
`Testing`, `Website` and so on directly inside it.

> **Don't rename or move anything inside `Pictures-Videos`.** The tags rely on every file
> staying where Google Drive put it. If something on Drive moves, delete your copy and download it
> again.

### 4. Tell the tagging tool where your photos are

1. In your `terps-racing` folder, open `tools` → `image-tagger`.
2. Copy the file `tagger.local.example.json` and rename the copy to **`tagger.local.json`**.
   (If you can't see `.json` at the end of file names, that's fine; just name it
   `tagger.local`.)
3. Find the location of your photo folder: hold **Shift**, right-click your `Pictures-Videos` folder,
   and choose **Copy as path**.
4. Open `tagger.local.json` in Notepad (right-click → **Open with** → **Notepad**). Replace the
   example path with yours. Two rules:
   - Use **forward slashes** `/` instead of backslashes `\`.
   - Leave `"name": "Pictures-Videos"` exactly as it is. Everyone's tags are saved under that name.

   It should end up looking like this (with your own path):

   ```json
   {
     "roots": [
       { "path": "C:/Users/yourname/Documents/Pictures-Videos", "name": "Pictures-Videos" }
     ]
   }
   ```
5. Save and close Notepad.

`tagger.local.json` stays on your computer only; GitHub Desktop won't upload it, so your folder
location stays private.

---

## Part 2: A tagging session

### 1. Get everyone else's latest tags first

Open **GitHub Desktop**. Check that **Current repository** says `terps-racing` and **Current
branch** says `main` (or whichever branch Brennen told you to use). Click **Fetch origin**, and if
the button then says **Pull origin**, click it.

Always do this before you start. It's how you avoid tagging over someone else's work.

### 2. Start the tagging tool

1. In GitHub Desktop, click **Repository → Open in Command Prompt** (on a Mac: **Open in
   Terminal**). If it asks which program to use, pick Command Prompt.
2. Type the following and press **Enter**:

   ```
   npm run tag-images
   ```

3. A browser tab opens at `http://localhost:5178` with the first untagged photo. (If it doesn't,
   open that address yourself.) The black Command Prompt window has to stay open while you tag.

### 3. Tag photos

- Each photo is shown next to the tag list.
- The photo's folders are already ticked: a photo in `Comp 2026/Car Photos/Accel` starts with
  those tags. Untick one only if the photo is clearly in the wrong folder.
- Tick every tag that describes the photo. Type in the search box (shortcut: **/**) to find a tag.
  Press **Enter** to tick the match. If nothing matches, Enter creates a new tag.
- To put a new tag inside an existing one (for example **Logo** inside **Sponsor**), hover the parent
  tag and click **+ child**.
- Press **Enter** (or **Save & next**) to save and go to the next photo. Every save is written to
  disk immediately, so you can't lose work.
- **Skip** (→) moves on without saving; the photo stays in **To tag** for later.
- **C** copies the tags from the last photo you saved, which is handy for a run of similar shots.
- **Review tagged** shows everything tagged so far. Click a photo to fix its tags.

**Good tags describe what's in the photo**, so the website can find it later. Some examples:

| Kind | Examples |
|---|---|
| Car | `Car/TR26`, `Car/TR25` |
| Event | `Event/Michigan 2026`, `Event/Pitt Shootout`, `Event/Testing` |
| Subject | `Subject/Car on track`, `Subject/Team`, `Subject/Shop work`, `Subject/Sponsor logo` |
| Quality | `Quality/Pro camera`, `Quality/Phone` |
| Problem | `Problem/Eyes closed`, `Problem/Blurry`, `Problem/Duplicate` |

Before creating a new tag, check whether one like it already exists, so the list doesn't end up with
`Team` and `team photo` meaning the same thing.

Raw camera files (`.NEF`, `.ARW`, `.HEIC`) can't be shown in the browser. They're still listed, and
**Open in default app** opens them in Windows Photos. Usually there's a `.jpg` copy of the same shot
elsewhere in the folder; tag that one instead.

### 4. Stop the tool

Click the black Command Prompt window and press **Ctrl + C**. Nothing is lost.

### 5. Send your tags to GitHub ("commit and push")

1. Go back to **GitHub Desktop**. On the left, under **Changes**, you should see
   `tools/image-tagger/tags.json` (and maybe `custom-tags.json` if you created new tags).
   - If you see **other** files listed, untick them. Only send the tag files.
2. At the bottom left, in **Summary**, write what you did, for example `Tagged Pitt Shootout photos`.
3. Click **Commit to main**.
4. Click **Push origin** at the top.

Done. The next person who clicks **Fetch origin → Pull origin** gets your tags.

---

## Working with other taggers

- **Split the folders.** Agree in the team chat who takes which folder (for example, you take
  `Pitt Shootout 2026`, someone else takes `Comp 2026/Car Photos`), so two people never tag the same
  photos.
- **Keep sessions short and push at the end of each one.** The longer you wait, the more likely
  someone else has changed the same file.
- **Always pull before you start** (Part 2, step 1).
- If GitHub Desktop ever mentions a **conflict**, don't try to fix it: stop and message Brennen. Your
  tags are safe on your computer in the meantime.

---

## If something goes wrong

| What you see | What to do |
|---|---|
| `'npm' is not recognized…` | Node.js isn't installed or the window was open before you installed it. Install Node.js (Part 1, step 1), then close and reopen Command Prompt. |
| `No photo folder set up yet` | You haven't created `tagger.local.json` yet. See Part 1, step 4. |
| `Photo folder not found: …` | The path in `tagger.local.json` is wrong. Check for typos, use forward slashes `/`, and make sure the folder still exists. |
| `Could not read …tagger.local.json` | The file has a typo: usually a missing quote or comma, or a single backslash `\`. Compare it with the example in Part 1, step 4. |
| The browser says the page can't be reached | The tool isn't running. Start it again (Part 2, step 2) and keep the Command Prompt window open. |
| A photo has no preview | It's a raw camera file (`.NEF`, `.ARW`, `.HEIC`). See the note in Part 2, step 3. |
| **Push origin** is rejected | Someone pushed first. Click **Pull origin**, then **Push origin** again. If it mentions a conflict, message Brennen. |
| Lots of photos you already tagged show up in **To tag** again | Your `Pictures-Videos` folder differs from everyone else's (renamed, moved, or downloaded at a different time). Re-download it from Drive (Part 1, step 3). |

Questions: message Brennen (Campus Coders Crew).
