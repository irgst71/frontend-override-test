(function (b) {
  (function a() {
    (function (k) {
      (function (d) {
document.write(`
<canvas id=\ "gameCanvas\">
</canvas>\n 
<div id=\ "overlay1\">\n 
  <canvas id=\ "hudCanvas\">
  </canvas>\n 
  <div id=\ "tankName\" class=\ "bold\">name
  </div>\n 
  <div id=\ "tankLevel\" class=\ "bold\">Level 0 Node-Base
  </div>\n 
  <div id=\ "tankScore\">\n 
    <div id=\ "tankScoreBar\">
    </div>\n 
    <div id=\ "tankScoreDisplay\" class=\ "light\">Score: 0
    </div>\n 
  </div>\n 
  <div id=\ "tankPartialLevel\">\n 
    <div id=\ "tankLevelBar\">
    </div>\n 
    <div id=\ "tankLevelDisplay\" class=\ "light\">0 / 100
    </div>\n 
  </div>\n 
  <div id=\ "leaderboard\">\n 
    <div id=\ "leaderboardTitle\" class=\ "bold\">LEADERBOARD
    </div>\n 
    <div id=\ "leaderboardEntries\">
    </div>\n 
    <input id=\ "chat\" type=\ "text\" placeholder=\ "Click or press ENTER\" maxlength=\ "100\">\n 
  </div>\n 
  <div id=\ "statUpgradesLeft\">\n 
    <div id=\ "statDisplayLeft\" class=\ "bold\">x0
    </div>\n 
  </div>\n 
  <div id=\ "statUpgradesRight\">\n 
    <div id=\ "statDisplayRight\" class=\ "bold\">0x
    </div>\n 
  </div>\n 
  <div id=\ "connecting\">Connecting
  </div>\n 
  <canvas id=\ "mapCanvas\" width=\ "500\" height=\ "500\">
  </canvas>\n 
  <div id=\ "debugSlide\" class=\ "light\">\n 
    <div id=\ "debugText\">
    </div>\n 
    <input type=\ "range\" min=\ "10\" max=\ "100\" value=\ "100\" class=\ "slider\" id=\ "hudOpacity\" list=\ "hudOpacityMarkers\">\n 
    <datalist id=\ "hudOpacityMarkers\">\n 
      <option value=\"10\">
      </option>\n 
      <option value=\"40\">
      </option>\n 
      <option value=\"70\">
      </option>\n 
      <option value=\"100\">
      </option>\n 
    </datalist>\n 
    <div class=\ "inline\" id=\ "hudOpacityDisplay\" style=\ "position:absolute;transform:translate(5px, 5px)\">HUD Opacity: 100%
    </div>\n 
    <br>\n 
    <input type=\ "range\" min=\ "50\" max=\ "175\" value=\ "125\" class=\ "slider\" id=\ "quality\" list=\ "qualityMarkers\">\n 
    <datalist id=\ "qualityMarkers\">\n 
      <option value=\"50\">
      </option>\n 
      <option value=\"75\">
      </option>\n 
      <option value=\"100\">
      </option>\n 
      <option value=\"125\">
      </option>\n 
      <option value=\"150\">
      </option>\n 
      <option value=\"175\">
      </option>\n 
    </datalist>\n 
    <div class=\ "inline\" id=\ "qualityDisplay\" style=\ "position:absolute;transform:translate(5px, 5px)\">Render Quality: 125%
    </div>\n 
    <br>\n 
    <input type=\ "range\" min=\ "0\" max=\ "100\" value=\ "100\" class=\ "slider\" id=\ "particles\" list=\ "particlesMarkers\">\n 
    <datalist id=\ "particlesMarkers\">\n 
      <option value=\"0\">
      </option>\n 
      <option value=\"50\">
      </option>\n 
      <option value=\"100\">
      </option>\n 
    </datalist>\n 
    <div class=\ "inline\" id=\ "particlesDisplay\" style=\ "position:absolute;transform:translate(5px, 5px)\">Particles: 100%
    </div>\n 
  </div>\n 
  <div id=\ "joystickLeft\">\n 
    <div id=\ "joystickLeftInner\">
    </div>\n 
  </div>\n 
  <div id=\ "joystickRight\">\n 
    <div id=\ "joystickRightInner\">
    </div>\n 
  </div>\n 
</div>\n 
<div id=\ "overlay2\">\n 
  <div id=\ "panel\" class=\ "panel\">\n 
    <div style=\ "position:absolute;bottom:150px;left:50%;transform:scale(1.3, 1.3) translate(-50%, 0);width:728px;background:rgba(0, 0, 0, 0.1)\">\n 
    </div>\n 
    <button id=\ "b1\" style=\ "font-weight:900;position: absolute; left: 50%; top: 50%; transform: translate(calc(-50% + 60px), 180px);font-size:30px;border-radius:5px;border:3px solid rgb(40, 40, 40);\" class=\ "radiantColorBackground\" onclick=\ "window.clicked&&window.clicked(event)\">Create Account
    </button>\n 
    <button id=\ "b2\" style=\ "font-weight:900;position: absolute; left: 50%; top: 50%; transform: translate(calc(-50% - 120px), 180px);font-size:30px;border-radius:5px;border:3px solid rgb(40, 40, 40);\" class=\ "radiantColorBackground\" onclick=\ "window.clicked2&&window.clicked2(event)\">Log in
    </button>\n 
    <button id=\ "b2\" style=\ "font-weight:900;position: absolute; left: 50%; top: 50%; transform: translate(-50%, -300px);font-size:30px;border-radius:5px;border:3px solid rgb(40, 40, 40);\" class=\ "radiantColorBackground\" onclick=\ "window.open('https://ko-fi.com/scenexe3')\">Support me!
    </button>\n 
    <button style=\ "position:absolute;top:0;left:0;background:none\" onclick=\ "aiptag.cmd.player.push(function() { aiptag.adplayer.startVideoAd(); });\">ad
    </button>\n 
    <div id=\ "title\" class=\ "radiantColor\">scenexe3.io
    </div>\n 
    <div id=\ "changelog\" class=\ "light\" style=\ "visibility:hidden\">CHANGELOG
    </div>\n 
    <div id=\ "serverSelectTitle\">Gamemode
    </div>\n 
    <div id=\ "discordButton\">\n 
      <img id=\ "discordIcon\" onclick=\ "window.open('https://discord.gg/FhhrmbQGex')\" src=\ "https://cdn.glitch.global/29134419-8262-4621-b4dc-41149f958893/discord.png\" />\n 
    </div>\n 
    <div id=\ "serverSelect\">\n 
      <div id=\ "serverSelectSlide\" class=\ "bold\">
        <div id=\ "serverSelectLeft\">Connecting...
        </div>
        <div id=\ "serverSelectRight\">Connecting...
        </div>
      </div>\n 
      <div id=\ "serverSelectLower\">\n 
        <div id=\ "serverSelectLowerText\" class=\ "bold\">???
        </div>\n 
      </div>\n 
      <div id=\ "serverSelectLeftOuter\">\n 
        <div id=\ "serverSelectArrow\" class=\ "bold\">&lt;
        </div>\n 
      </div>\n 
      <div id=\ "serverSelectRightOuter\">\n 
        <div id=\ "serverSelectArrow\" class=\ "bold\">&gt;
        </div>\n 
      </div>\n 
    </div>\n 
    <div id=\ "credits\">\n 
      <div id=\ "creditsTitle\">\n 
        <div id=\ "creditsText\" class=\ "bold\">Leaderboard
        </div>\n 
      </div>\n 
      <div id=\ "creditsContent\" class=\ "light\">\n 
      </div>\n 
    </div>\n 
    <div id=\ "featured\">\n 
      <div id=\ "channel\">\n 
        <img id=\ "channelIcon\" />\n 
        <div id=\ "channelName\" class=\ "bold\">
        </div>\n 
      </div>\n 
      <div id=\ "creditsContent2\" class=\ "light\">
      </div>\n 
      <img id=\ "screen\" />\n 
    </div>\n 
    <div id=\ "connectingSmall\">Connecting
    </div>\n 
    <div id=\ "playMenu\" style=\ "opacity:0;pointer-events:none;\">\n 
      <input id=\ "name\" type=\ "text\" placeholder=\ "Display Name\" maxlength=\ "50\">\n 
      <button id=\ "playButton\">PLAY
      </button>\n 
      <div id=\ "respawnText\" class=\ "light\">
      </div>\n 
    </div>\n 
    <div class=\ "g-recaptcha\" data-sitekey=\ "6LcSVkApAAAAAOYoJ4ISPYibnGJphu2UuFulDYEu\">
    </div>\n 
  </div>\n 
  <div id=\ "respawnPanel\" class=\ "panel\" style=\ "top:-100%\">\n 
    <div id=\ "respawnTitle\">You died!
    </div>\n 
    <div id=\ "killer\" class=\ "light\">you were killed by
    </div>\n 
    <canvas id=\ "respawnCanvas\" width=\ "750\" height=\ "750\">
    </canvas>\n 
    <button id=\ "respawnContinue\">Continue
    </button>\n 
  </div>\n 
</div>\n 
<div id=\ "adpanel\" class=\ "panel\">\n 
  <div id=\ "-0\" style=\ "pointer-events:all;position:absolute;top:55%;left:100%;transform:scale(1.4, 1.4) translate(-100%,-50%);width:300px;height:600px;\">\n 
    <div style=\ "position:absolute;top:0;left:0;width:100%;height:100%\">\n 
      <div id=\ "g0\">\n 
        <script async src=\ "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8917458525131511\" \n crossorigin=\ "anonymous\">
        </script>\n
        <!-- unit 1 -->\n 
        <ins class=\ "adsbygoogle\" \n style=\ "display:block\" \n data-ad-client=\ "ca-pub-8917458525131511\" \n data-ad-slot=\ "9470963581\" \n data-ad-format=\ "auto\" \n data-full-width-responsive=\ "true\">
        </ins>\n 
        <script id=\ "+0\">
          \
          n(adsbygoogle = window.adsbygoogle || []).push({
          }
                                                        );
          \
          n
        </script>\n
      </div>\n
      <!--\n      <center id='scenexe2-io_300x600_2'>\n        <script id=\"+0\" type='text/javascript'>\n        aiptag.cmd.display.push(function() { aipDisplayTag.display('scenexe2-io_300x600_2'); });\n        </script>\n      </center>\n      -->\n
    </div>\n 
  </div>\n 
  <div id=\ "-1\" style=\ "pointer-events:all;position:absolute;top:55%;left:0;transform:scale(1.4, 1.4) translate(0,-50%);width:300px;height:600px;\">\n 
    <div style=\ "position:absolute;top:0;left:0;width:100%;height:100%\">\n 
      <div id=\ "g1\">\n 
        <script async src=\ "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8917458525131511\" \n crossorigin=\ "anonymous\">
        </script>\n
        <!-- unit 2 -->\n 
        <ins class=\ "adsbygoogle\" \n style=\ "display:block\" \n data-ad-client=\ "ca-pub-8917458525131511\" \n data-ad-slot=\ "7607217577\" \n data-ad-format=\ "auto\" \n data-full-width-responsive=\ "true\">
        </ins>\n 
        <script id=\ "+1\">
          \
          n(adsbygoogle = window.adsbygoogle || []).push({
          }
                                                        );
          \
          n
        </script>\n
      </div>\n
      <!--\n      <center id='scenexe2-io_300x600'>\n        <script id=\"+1\" type='text/javascript'>\n        aiptag.cmd.display.push(function() { aipDisplayTag.display('scenexe2-io_300x600'); });\n        </script>\n      </center>\n      -->\n
    </div>\n 
  </div>\n 
  <div id=\ "-2\" style=\ "pointer-events:all;position:absolute;bottom:199px;left:50%;transform:scale(1.4, 1.4) translate(-50%,0);width:1200px;height:230px;\">\n 
    <div style=\ "position:absolute;top:0;left:0;width:100%;height:100%\">\n 
      <div id=\ "g2\">\n 
        <script async src=\ "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8917458525131511\" \n crossorigin=\ "anonymous\">
        </script>\n
        <!-- unit 3 -->\n 
        <ins class=\ "adsbygoogle\" \n style=\ "display:block\" \n data-ad-client=\ "ca-pub-8917458525131511\" \n data-ad-slot=\ "9152033847\" \n data-ad-format=\ "auto\" \n data-full-width-responsive=\ "true\">
        </ins>\n 
        <script id=\ "+2\">
          \
          n(adsbygoogle = window.adsbygoogle || []).push({
          }
                                                        );
          \
          n
        </script>\n
      </div>\n
      <!--\n      <center id='scenexe2-io_970x250'>\n        <script id=\"+2\" type='text/javascript'>\n        aiptag.cmd.display.push(function() { aipDisplayTag.display('scenexe2-io_970x250'); });\n        </script>\n      </center>\n      -->\n
    </div>\n 
  </div>\n 
</div>\n 
<div id=\ "modals\" class=\ "panel\" style=\ "pointer-events:none\">
  <div style=\ "pointer-events:all\">\n 
    <a href=\ "#\" onclick=\ "window.open('privacy-policy')\" style=\ "font-weight:700;position:absolute;right:20px;bottom:20px;background:rgb(255, 255, 0);border-radius:6px;padding:15px;font-size:20px;\">Privacy Policy
    </a>\n 
    <a href=\ "#\" onclick=\ "window.open('terms-of-service')\" style=\ "font-weight:700;position:absolute;right:200px;bottom:20px;background:rgb(127, 127, 255);border-radius:6px;padding:15px;font-size:20px;\">Terms Of Use
    </a>\n 
    <a href=\ "#\" onclick=\ "page.openTips()\" style=\ "font-weight:700;position:absolute;right:370px;bottom:20px;background:rgb(0, 255, 255);border-radius:6px;padding:15px;font-size:20px;\">How To Play
    </a>\n 
    <a href=\ "#\" onclick=\ "page.openFeedback()\" style=\ "font-weight:700;position:absolute;right:530px;bottom:20px;background:rgb(255, 0, 255);border-radius:6px;padding:15px;font-size:20px;\">Contact Us
    </a>\n 
    <a href=\ "#\" onclick=\ "page.openChangelog()\" style=\ "font-weight:700;position:absolute;right:680px;bottom:20px;background:rgb(255, 127, 127);border-radius:6px;padding:15px;font-size:20px;\">Changelog
    </a>\n 
    <a href=\ "#\" onclick=\ "window.open('https://scenexe2io.fandom.com/wiki/Scenexe2.io_Wiki')\" style=\ "font-weight:700;position:absolute;right:827px;bottom:20px;background:rgb(127, 255, 127);border-radius:6px;padding:15px;font-size:20px;\">Fandom
    </a>\n 
    <div id=\ "tipsDark\" class=\ "panel\">
    </div>\n 
    <div id=\ "tips\">\n 
      <div id=\ "tipsTitle\" class=\ "light\">Welcome to scenexe3.io!
      </div>\n
      <hr style=\ "width:1500px;margin-top:80px;\">\n 
      <div id=\ "tipsContent\" class=\ "light\">\n
        <!--<div style=\"line-height: 140%;\">scenexe2 is a scenexe-inspired game. You can play scenexe.io <span class=\"link\" onclick=\"window.open('https://scenexe.io')\">here</span>.</div>\n      <hr>-->\n 
        <div style=\ "line-height: 140%;\" class=\ "radiantColor\">Keybinds
        </div>\n 
        <div style=\ "line-height: 140%;\">(E) Autofire - automatically shoots
        </div>\n 
        <div style=\ "line-height: 140%;\">(C) Autospin - automatically spins
        </div>\n 
        <div style=\ "line-height: 140%;\">(V) Passive Mode - disable/enable auras and turrets
        </div>\n 
        <div style=\ "line-height: 140%;\">(X) Spin Lock - locks direction
        </div>\n 
        <div style=\ "line-height: 140%;\">(M) Debug Mode - opens debug menu
        </div>\n 
        <div style=\ "line-height: 140%;\">(N) Bullet Health Bars - show/hide bullet health bars
        </div>\n 
        <div style=\ "line-height: 140%;\">(J) Screenshot - copy current view as base64
        </div>\n 
        <div style=\ "line-height: 140%;\">(K) View Screenshot - view screenshot
        </div>\n 
        <div style=\ "line-height: 140%;\">(Q) Show Coordinates - displays coordinates
        </div>\n 
        <div style=\ "line-height: 140%;\">(R) Reverse Direction - reverses direction
        </div>\n 
        <div style=\ "line-height: 140%;\">(Y) Static Camera - turns off camera drag
        </div>\n
        <hr>\n 
        <div style=\ "line-height: 140%;\" class=\ "radiantColor\">Controls
        </div>\n 
        <div style=\ "line-height: 140%;\">Use the WASD keys or the arrow keys to move, and use the mouse to aim.
        </div>\n 
        <div style=\ "line-height: 140%;\">Click to shoot.
        </div>\n 
        <div style=\ "line-height: 140%;\">Press ENTER to chat.
        </div>\n
        <hr>\n 
        <div style=\ "line-height: 140%;\" class=\ "radiantColor\">Polygons
        </div>\n 
        <div style=\ "line-height: 140%;\">Polygons are passive entities you can kill to gain score.
        </div>\n 
        <div style=\ "line-height: 140%;\">Polygons spawn with 3 to 13 sides. The more sides a polygons has, the more score it has.
        </div>\n 
        <div style=\ "line-height: 140%;\">Bigger polygons spawn more in the center of the map.
        </div>\n 
        <div style=\ "line-height: 140%;\">Sometimes polygons change colors, this means it is radiant, and it has 25x more score.
        </div>\n
        <hr>\n 
        <div style=\ "line-height: 140%;\" class=\ "radiantColor\">Upgrades
        </div>\n 
        <div style=\ "line-height: 140%;\">You can separately upgrade your weapon and body.
        </div>\n 
        <div style=\ "line-height: 140%;\">Your weapon upgrade has barrels and turrets.
        </div>\n 
        <div style=\ "line-height: 140%;\">Your body upgrade lets you move faster, have more health, damage enemies close to you, heal friends, and more.
        </div>\n 
        <div style=\ "line-height: 140%;\">You can choose starter upgrades at level 1, and can upgrade further at level 15, 30, and 45.
        </div>\n
        <hr>\n 
        <div style=\ "line-height: 140%;\" class=\ "radiantColor\">Tanks
        </div>\n 
        <div style=\ "line-height: 140%;\">Every player controls a tank.
        </div>\n 
        <div style=\ "line-height: 140%;\">There are 4 tank teams: Red, Blue, Green, and Purple.
        </div>\n 
        <div style=\ "line-height: 140%;\">In FFA, there are no teams. Anyone who is red is an enemy.
        </div>\n 
        <div style=\ "line-height: 140%;\">In 2teams, there are 2teams: Red and Blue.
        </div>\n 
        <div style=\ "line-height: 140%;\">In 4teams, there are all 4 teams.
        </div>\n 
        <div style=\ "line-height: 140%;\">All intermediate dimensions have 4 teams.
        </div>\n
        <hr>\n 
        <div style=\ "line-height: 140%;\" class=\ "radiantColor\">Wormholes
        </div>\n 
        <div style=\ "line-height: 140%;\">If you are level 60, you can enter wormholes.
        </div>\n 
        <div style=\ "line-height: 140%;\">If the wormhole is white, it will turn anyone inside into a celestial and send them to the sanctuary.
        </div>\n 
        <div style=\ "line-height: 140%;\">If the wormhole is white but has spikes coming out of it, this means it is ruptured. Any tank can enter a ruptured wormhole. It will send tanks inside to the crossroads.
        </div>\n 
        <div style=\ "line-height: 140%;\">If the wormhole is ruptured but is red, purple, or green, this means it will send tanks to FFA, 2teams, and 4teams, respectively.
        </div>\n
        <hr>\n 
        <div style=\ "line-height: 140%;\" class=\ "radiantColor\">Celestials
        </div>\n 
        <div style=\ "line-height: 140%;\">Celestials are pink tanks that are triangles.
        </div>\n 
        <div style=\ "line-height: 140%;\">You can become a celestial by entering a wormhole after reaching level 60.
        </div>\n 
        <div style=\ "line-height: 140%;\">After ascending, you will become a celestial. Celestials have separate upgrades from tanks.
        </div>\n 
        <div style=\ "line-height: 140%;\">All Celestials are on the same team, pink team.
        </div>\n 
        <div style=\ "line-height: 140%;\">You can choose starter upgrades at level 75, and can upgrade further at level 90.
        </div>\n
        <hr>\n 
        <div style=\ "line-height: 140%;\">Theres more to be found in this game, but we don't know yet.
        </div>\n 
        <div style=\ "line-height: 140%;\">It's your job to find them!
        </div>\n 
        <div style=\ "line-height: 140%;\">Click PLAY to start the game.
        </div>\n
      </div>\n
      <hr style=\ "width:1500px;position:absolute;bottom:80px;left:50%;transform:translate(-50%,0);\">\n 
      <button id=\ "tipsBack\" class=\ "tankEditorButton\">BACK
      </button>\n
    </div>\n 
    <div id=\ "contactDark\" class=\ "panel\">
    </div>\n 
    <div id=\ "contact\">\n 
      <div id=\ "contactTitle\" class=\ "light\">Submit Feedback
      </div>\n
      <hr style=\ "width:550px;margin-top:80px;\">\n 
      <div id=\ "contactHeader\" class=\ "light\">Feedback:
      </div>\n 
      <textarea id=\ "contactContent\" maxlength=\ "1000\" placeholder=\ "1000 character limit\">
      </textarea>\n
      <hr style=\ "width:550px;position:absolute;bottom:80px;left:50%;transform:translate(-50%,0);\">\n 
      <button id=\ "contactSubmit\" class=\ "tankEditorButton\">SUBMIT
      </button>\n 
      <button id=\ "contactCancel\" class=\ "tankEditorButton\">CANCEL
      </button>\n
    </div>\n 
    <div id=\ "changelogDark\" class=\ "panel\">
    </div>\n 
    <div id=\ "changelogFull\">\n 
      <div id=\ "changelogTitle\" class=\ "light\">Changelog
      </div>\n
      <hr style=\ "width:1500px;margin-top:80px;\">\n 
      <div id=\ "changelogContent\" class=\ "light\">
      </div>\n
      <hr style=\ "width:1500px;position:absolute;bottom:80px;left:50%;transform:translate(-50%,0);\">\n 
      <button id=\ "changelogBack\" class=\ "tankEditorButton\">BACK
      </button>\n
    </div>\n 
    <div id=\ "accountDark\" class=\ "panel\">
    </div>\n 
    <div id=\ "accountFull\">\n 
      <div id=\ "accountContent\" class=\ "light\">
      </div>\n
      <hr style=\ "width:1500px;position:absolute;bottom:80px;left:50%;transform:translate(-50%,0);\">\n 
      <button id=\ "accountBack\" class=\ "tankEditorButton\">BACK
      </button>\n
    </div>\n 
    <div id=\ "disconnectDark\" class=\ "panel\">
    </div>\n 
    <div id=\ "disconnect\">\n 
      <div id=\ "disconnectTitle\" class=\ "light\">Disconnected
      </div>\n 
      <div id=\ "disconnectText\" class=\ "bold\">An unexpected error occurred
      </div>\n 
      <button id=\ "disconnectReload\" class=\ "tankEditorButton\">RELOAD
      </button>\n 
    </div>\n 
    <div id=\ "adblockDark\" class=\ "panel\">
    </div>\n 
    <div id=\ "adblock\">\n 
      <div id=\ "adblockTitle\" class=\ "light\">Please disable your adblocker!
      </div>\n 
      <div id=\ "adblockText\" class=\ "bold\">Running scenexe2's servers aren't free. We don't want to make players pay to play, but ads are required to offset the costs. Ads support the game and allow it to keep updating and expanding.
      </div>\n 
      <button id=\ "adblockContinue\" class=\ "tankEditorButton\">CONTINUE
      </button>\n 
    </div>\n 
    <div id=\ "tankEditor\" class=\ "panel\" style=\ "visibility:hidden\">\n 
    </div>\n 
  </div>
</div>\n 
<div id=\ "videoad\">
</div>\n 
<div id=\ "bottom\">
</div>

`)
document.write(`
          <style>
            html {
               height: 100%;
               width: 100%;
               overflow: hidden;
              
            }
          
            body {
               visibility: hidden;
               opacity: 0;
               transition: opacity 1s cubic-bezier(0, 0, 0, 1);
              
            }
          
            .radiantColor {
               animation-duration: 3.14s;
               animation-name: radiantColor;
               animation-iteration-count: infinite;
              
            }
          
            .radiantBackground {
               animation-duration: 3.14s;
               animation-name: radiantBackground;
               animation-iteration-count: infinite;
              
            }
          
            .radiantColorBackground {
               animation-duration: 3.14s;
               animation-name: radiantColor, radiantBackground;
               animation-iteration-count: infinite;
              
            }
          
            @keyframes radiantColor {
               0% {
                color: rgb(191, 246, 246)
              }
          
               5% {
                color: rgb(211, 254, 234)
              }
          
               10% {
                color: rgb(229, 255, 217)
              }
          
               15% {
                color: rgb(243, 249, 198)
              }
          
               20% {
                color: rgb(252, 239, 178)
              }
          
               25% {
                color: rgb(255, 223, 159)
              }
          
               30% {
                color: rgb(252, 205, 144)
              }
          
               35% {
                color: rgb(243, 185, 133)
              }
          
               40% {
                color: rgb(229, 165, 128)
              }
          
               45% {
                color: rgb(211, 149, 129)
              }
          
               50% {
                color: rgb(191, 136, 136)
              }
          
               55% {
                color: rgb(172, 129, 149)
              }
          
               60% {
                color: rgb(154, 128, 165)
              }
          
               65% {
                color: rgb(140, 133, 185)
              }
          
               70% {
                color: rgb(131, 144, 205)
              }
          
               75% {
                color: rgb(128, 159, 223)
              }
          
               80% {
                color: rgb(131, 178, 239)
              }
          
               85% {
                color: rgb(140, 198, 249)
              }
          
               90% {
                color: rgb(154, 217, 255)
              }
          
               95% {
                color: rgb(172, 234, 254)
              }
          
               100% {
                color: rgb(191, 246, 246)
              }
          
              
            }
          
            @keyframes radiantBackground {
               0% {
                background: rgb(64, 119, 119)
              }
          
               5% {
                background: rgb(83, 126, 106)
              }
          
               10% {
                background: rgb(101, 127, 90)
              }
          
               15% {
                background: rgb(115, 122, 70)
              }
          
               20% {
                background: rgb(124, 111, 50)
              }
          
               25% {
                background: rgb(128, 96, 32)
              }
          
               30% {
                background: rgb(124, 77, 16)
              }
          
               35% {
                background: rgb(115, 57, 6)
              }
          
               40% {
                background: rgb(101, 38, 0)
              }
          
               45% {
                background: rgb(83, 21, 1)
              }
          
               50% {
                background: rgb(64, 9, 9)
              }
          
               55% {
                background: rgb(44, 1, 21)
              }
          
               60% {
                background: rgb(26, 0, 38)
              }
          
               65% {
                background: rgb(12, 6, 57)
              }
          
               70% {
                background: rgb(3, 16, 77)
              }
          
               75% {
                background: rgb(0, 32, 96)
              }
          
               80% {
                background: rgb(3, 50, 111)
              }
          
               85% {
                background: rgb(12, 70, 122)
              }
          
               90% {
                background: rgb(26, 90, 127)
              }
          
               95% {
                background: rgb(44, 106, 126)
              }
          
               100% {
                background: rgb(64, 119, 119)
              }
          
              
            }
          
            button {
               cursor: pointer;
              
            }
          
            .leftPanel {
               background-color: rgba(20, 20, 20, 0.7);
               border: 6px solid rgba(20, 20, 20, 0.2);
               border-radius: 8px;
               padding: 10px;
               overflow-y: scroll;
               overflow-x: hidden;
               width: 500px;
               height: calc(100% - 32px);
               position: absolute;
               top: 0;
               left: 0;
               z-index: 10;
               backdrop-filter: blur(10px);
              
            }
          
            .rightPanel {
               background-color: rgba(20, 20, 20, 0.7);
               border: 6px solid rgba(20, 20, 20, 0.2);
               border-radius: 8px;
               padding: 10px;
               overflow-y: scroll;
               overflow-x: hidden;
               width: 500px;
               height: calc(100% - 32px);
               position: absolute;
               top: 0;
               right: 0;
               z-index: 10;
               backdrop-filter: blur(10px);
              
            }
          
            .barrelListInner {
               background-color: rgba(20, 20, 20, 0.2);
               border: 6px solid rgba(20, 20, 20, 0.2);
               border-radius: 8px;
               padding: 10px;
               overflow-y: scroll;
               overflow-x: hidden;
               width: 450px;
               height: 450px;
               margin-top: 10px;
              
            }
          
            .text {
               font-weight: 800;
              
            }
          
            .input {
               background-color: rgba(0, 0, 0, 0.5);
               border: 6px solid rgba(0, 0, 0, 0.2);
               border-radius: 8px;
               padding: 2px;
               padding-left: 5px;
               padding-right: 5px;
               font-size: 20px;
               color: rgb(180, 180, 180);
              
            }
          
            .input:hover {
               background-color: rgba(0, 0, 0, 0.6);
              
            }
          
            .input:active {
               background-color: rgba(0, 0, 0, 0.7);
              
            }
          
            .red {
               background-color: rgba(255, 0, 0, 0.5);
              
            }
          
            .red:hover {
               background-color: rgba(255, 0, 0, 0.6);
              
            }
          
            .red:active {
               background-color: rgba(255, 0, 0, 0.7);
              
            }
          
            .link {
               color: rgb(100, 150, 250);
               cursor: pointer;
               text-decoration: underline;
              
            }
          
            .link:hover {
               color: rgb(100, 150, 250);
               text-decoration: underline;
              
            }
          
            .link:active {
               color: rgb(90, 137, 220);
               text-decoration: underline;
              
            }
          
            #serverSelectLower {
               position: absolute;
               bottom: 0;
               left: 0;
               width: 100%;
               height: 50%;
               border-radius: 5px;
              
            }
          
            .g-recaptcha {
               position: absolute;
               transform: scale(1.47) translate(-50%, -50%);
               top: calc(50% + 14px);
               left: 50%;
               height: 0px;
               width: 301px;
               opacity: 0;
               pointer-events: none;
               transition: opacity 0.5s ease;
              
            }
          
            #serverSelectRightOuter,
            #serverSelectLeftOuter {
               position: absolute;
               top: 32px;
               cursor: pointer;
               height: 45px;
               width: 40px;
               font-size: 75px;
               transition: font-size 0.4s cubic-bezier(0, 0, 0, 1);
              
            }
          
            #serverSelectRightOuter {
               right: 30px;
               transform: translate(50%, -50%);
              
            }
          
            #serverSelectLeftOuter {
               left: 30px;
               transform: translate(-50%, -50%);
              
            }
          
            #serverSelectLowerText {
               position: absolute;
               top: 23px;
               left: 50%;
               transform: translate(-50%, 0);
               font-weight: 700;
               font-size: 20px;
               white-space: nowrap;
              
            }
          
            #serverSelectRightOuter:hover,
            #serverSelectLeftOuter:hover {
               font-size: 85px;
              
            }
          
            #serverSelectRightOuter:active,
            #serverSelectLeftOuter:active {
               font-size: 100px;
               transition: font-size ease 0s;
              
            }
          
            #credits {
               width: 420px;
               height: 380px;
               border-radius: 5px;
               box-shadow: 0 0 0 5px rgba(127, 127, 127, 0.4);
               position: absolute;
               top: calc(50% - 20px);
               left: calc(50% - 470px);
               transform: translate(-50%, -50%);
               background: rgba(127, 127, 127, 0.2);
              
            }
          
            #creditsContent,
            #creditsContent2 {
               width: 360px;
               height: 260px;
               border-radius: 5px;
               box-shadow: 0 0 0 5px rgba(0, 0, 0, 0.2);
               position: absolute;
               top: 75px;
               left: 50%;
               transform: translate(-50%, 0);
               background: rgba(0, 0, 0, 0.1);
               font-weight: 800;
               font-size: 21px;
               padding: 15px;
               overflow-x: hidden;
               overflow-y: auto;
              
            }
          
            #featured {
               width: 420px;
               height: 380px;
               border-radius: 5px;
               box-shadow: 0 0 0 5px rgba(127, 127, 127, 0.4);
               position: absolute;
               top: calc(50% - 20px);
               left: calc(50% + 470px);
               transform: translate(-50%, -50%);
               background: rgba(127, 127, 127, 0.2);
              
            }
          
            #screen {
               position: absolute;
               top: 70px;
               left: 10px;
               width: 400px;
               cursor: pointer;
               border-radius: 7px;
              
            }
          
            #channel,
            #creditsTitle {
               position: absolute;
               top: 10px;
               left: 10px;
               width: 390px;
               height: 40px;
               border-radius: 25px;
               background: rgba(0, 0, 0, 0.1);
               border: 5px solid rgba(0, 0, 0, 0.1);
              
            }
          
            #channelIcon {
               position: absolute;
               top: -5px;
               left: -5px;
               width: 40px;
               height: 40px;
               border-radius: 30px;
               border: 5px solid rgba(0, 0, 0, 0.2);
              
            }
          
            #creditsText {
               position: absolute;
               top: 50%;
               left: 15px;
               transform: translate(0, -50%);
               font-size: 20px;
               font-weight: 800;
               cursor: pointer;
              
            }
          
            #channelName {
               position: absolute;
               top: 50%;
               left: 53px;
               transform: translate(0, -50%);
               font-size: 20px;
               font-weight: 800;
               cursor: pointer;
              
            }
          
            #channelName:hover {
               color2: rgb(100, 150, 250);
               text-decoration2: underline;
              
            }
          
            #channelName:active {
               color2: rgb(90, 137, 220);
               text-decoration2: underline;
              
            }
          
            #joystickRight,
            #joystickLeft {
               position: absolute;
               background: rgba(127, 127, 127, 0.4);
               width: 140px;
               height: 140px;
               border-radius: 70px;
               transform: translate(-50%, -50%);
               visibility: hidden;
              
            }
          
            #joystickRightInner,
            #joystickLeftInner {
               position: absolute;
               background: rgba(127, 127, 127, 0.3);
               width: 100px;
               height: 100px;
               border-radius: 50px;
               transform: translate(-40px, -40px);
               top: 10px;
               left: 10px;
              
            }
          
            #killer {
               font-size: 30px;
               position: absolute;
               top: 150px;
               left: 15%;
               width: 70%;
               text-align: center;
               font-weight: 700;
              
            }
          
            #respawnContinue {
               border: 5px solid rgb(20, 20, 20);
               background-color: rgba(255, 255, 255, 0.75);
               position: absolute;
               top: 10px;
               height: 30px;
               font-size: 25px;
               font-weight: 700;
              
            }
          
            #respawnContinue {
               top: 80%;
               left: 50%;
               transform: translate(-50%, 0);
               height: 50px;
               width: 140px;
               border-radius: 7px;
              
            }
          
            #respawnTitle {
               -webkit-text-stroke-color: rgb(0, 0, 0);
               -webkit-text-stroke-width: 3.3px;
               color: rgb(255, 255, 255);
               font-weight: 700;
               position: absolute;
               top: 60px;
               left: 50%;
               transform: translate(-50%, 0);
               font-size: 80px;
              
            }
          
            #respawnContinue:hover {
               background-color: rgba(255, 255, 255, 0.85);
              
            }
          
            #respawnContinue:active {
               background-color: rgba(255, 255, 255, 0.75);
              
            }
          
            #respawnPanel {
               transition: top 0.5s ease;
              
            }
          
            #serverSelect {
               overflow: hidden;
               width: 475px;
               height: 140px;
               border-radius: 7px;
               box-shadow: 0 0 0 5px rgb(0, 0, 0);
               position: absolute;
               top: calc(50% - 70px);
               left: 50%;
               transform: translate(-50%, -50%);
               background: rgb(255, 0, 0);
              
            }
          
            .leaderboardCanvas {
               width: 40px;
               height: 40px;
               position: absolute;
               right: 100%;
               top: 50%;
               transform: translate(6px, -50%);
              
            }
          
            .leaderboardBar {
               width: calc(100% - 8px);
               height: calc(100% - 8px);
               position: absolute;
               top: 4px;
               left: 4px;
               border-radius: 10px;
               overflow: hidden;
              
            }
          
            .slider {
               pointer-events: all;
              
            }
          
            .leaderboardSlide {
               width: 100%;
               height: 100%;
               position: absolute;
               top: 0;
               right: 50%;
               border-radius: 10px;
              
            }
          
            .leaderboardText {
               font-size: 12px;
               padding-top: 3px;
               width: 100%;
               height: 100%;
               position: absolute;
               top: 0;
               left: 0;
              
            }
          
            #chat {
               pointer-events: all;
               position: absolute;
               right: 0;
               border-radius: 5px;
               font-size: 16px;
               width: 235px;
               height: 27px;
               padding: 3px;
               transform-origin: right top;
               background-color: rgba(15, 15, 15, 0.75);
               color: rgb(155, 155, 155);
               box-shadow: rgb(0, 0, 0) 0px 0px 0px 0.4vmin;
               border: none;
               outline: none;
               top: 258px;
              
            }
          
            #tankName {
               pointer-events: none;
               position: absolute;
               left: 50%;
               transform: translate(-50%, 0);
               bottom: 99px;
               font-size: 59px;
               color: rgb(255, 255, 255);
               font-weight: 600;
               white-space: nowrap;
              
            }
          
            #changelog {
               position: absolute;
               top: 31px;
               left: 31px;
               font-weight: 700;
               font-size: 20px;
               width: calc(50% - 300px);
              
            }
          
            #changelogDark,
            #tipsDark,
            #contactDark,
            #disconnectDark,
            #accountDark,
            #adblockDark {
               background: rgba(0, 0, 0, 0.5);
               pointer-events: none;
               opacity: 0;
               transition: opacity 0.5s ease;
              
            }
          
            #changelogTitle,
            #tipsTitle,
            #contactTitle,
            #disconnectTitle,
            #adblockTitle {
               position: absolute;
               top: 25px;
               left: 50%;
               transform: translate(-50%, 0);
               font-size: 40px;
               font-weight: 700;
               width: 100%;
               text-align: center;
              
            }
          
            #disconnectText,
            #adblockText {
               position: absolute;
               top: 50%;
               left: 50%;
               transform: translate(-50%, -50%);
               font-size: 30px;
               font-weight: 700;
               width: 70%;
               text-align: center;
              
            }
          
            #changelogContent,
            #tipsContent {
               position: absolute;
               top: 91px;
               left: 50%;
               transform: translate(-50%, 0);
               width: 1460px;
               height: calc(100% - 230px);
               font-size: 30px;
               font-weight: 500;
               padding: 20px;
               overflow-y: scroll;
               overflow-x: hidden;
              
            }
          
            #accountContent {
               position: absolute;
               top: 40px;
               left: 50%;
               transform: translate(-50%, 0);
               width: 1460px;
               height: calc(100% - 199px);
               font-size: 30px;
               font-weight: 700;
               padding: 20px;
               background: rgba(0, 0, 0, 0.2);
               overflow-y: auto;
               overflow-x: hidden;
              
            }
          
            #changelogBack,
            #tipsBack,
            #contactSubmit,
            #contactCancel,
            #disconnectReload,
            #accountBack,
            #adblockContinue {
               position: absolute;
               bottom: 20px;
               left: 50%;
               transform: translate(-50%, 0);
               font-weight: 700;
               color: rgb(255, 255, 255);
               font-size: 30px;
               padding-top: 5px;
               padding-left: 5px;
               padding-left: 10px;
               padding-right: 10px;
              
            }
          
            #contactHeader {
               font-weight: 700;
               font-size: 30px;
               margin-left: 50px;
               margin-top: 20px;
              
            }
          
            #contactContent {
               width: 525px;
               height: 500px;
               background: rgba(0, 0, 0, 0.2);
               border: 5px solid rgba(0, 0, 0, 0.3);
               border-radius: 9px;
               resize: none;
               margin-left: 48px;
               margin-top: 15px;
               color: rgb(255, 255, 255);
               font-size: 25px;
               font-weight: 600;
               padding: 10px;
              
            }
          
            #disconnectReload {
               left: 50%;
              
            }
          
            #contactSubmit {
               left: calc(50% - 80px);
              
            }
          
            #contactCancel {
               left: calc(50% + 80px);
              
            }
          
            #changelogFull,
            #accountFull,
            #tips,
            #contact,
            #disconnect,
            #adblock {
               position: absolute;
               top: -100%;
               left: 50%;
               width: 1600px;
               height: calc(100% - 200px);
               transform: translate(-50%, -50%);
               background: rgba(0, 0, 0, 0.7);
               border: 5px solid rgba(0, 0, 0, 0.2);
               border-radius: 9px;
               transition: top 0.5s ease;
              
            }
          
            #contact {
               width: 650px;
               height: 800px;
              
            }
          
            #disconnect {
               width: 550px;
               height: 300px;
              
            }
          
            #adblock {
               width: 900px;
               height: 400px;
              
            }
          
            #tankLevel {
               pointer-events: none;
               position: absolute;
               left: 50%;
               transform: translate(-50%, 0);
               bottom: 75px;
               font-size: 21px;
               color: rgb(255, 255, 255);
               font-weight: 600;
              
            }
          
            #tankScore {
               pointer-events: none;
               position: absolute;
               background: rgb(0, 0, 0);
               width: 335px;
               height: 27px;
               border-radius: 13.5px;
               bottom: 43px;
               left: 50%;
               transform: translate(-50%, 0);
               color: rgb(255, 255, 255);
               text-align: center;
               font-size: 20px;
               font-weight: 600;
              
            }
          
            #tankScoreDisplay {
               position: absolute;
               width: 100%;
               top: 1px;
               left: 0;
              
            }
          
            #tankLevelDisplay {
               position: absolute;
               width: 100%;
               top: 1px;
               left: 0;
              
            }
          
            #tankScoreBar {
               position: absolute;
               top: 5.5px;
               left: 6px;
               background: rgb(255, 0, 0);
               height: 15px;
               border-radius: 7.5px;
               width: 323px;
               width: 15px;
              
            }
          
            #tankLevelBar {
               position: absolute;
               top: 5.5px;
               left: 6px;
               background: rgb(255, 0, 0);
               height: 22px;
               border-radius: 11px;
               transition: width 1s cubic-bezier(0, 0, 0.3, 1);
              
            }
          
            #tankPartialLevel {
               pointer-events: none;
               position: absolute;
               background: rgb(0, 0, 0);
               width: 440px;
               height: 34px;
               border-radius: 17px;
               bottom: 6px;
               left: 50%;
               transform: translate(-50%, 0);
               color: rgb(255, 255, 255);
               text-align: center;
               font-size: 25px;
               font-weight: 600;
              
            }
          
            #leaderboard {
               pointer-events: none;
               position: absolute;
               right: 15px;
               transform-origin: right top;
               top: 6px;
               width: 244px;
              
            }
          
            #mapCanvas {
               pointer-events: none;
               position: absolute;
               left: 10px;
               transform-origin: left top;
               top: 10px;
               width: 180px;
               height: 180px;
               border: 5px solid rgba(0, 0, 0, 0.5);
              
            }
          
            #statUpgradesLeft {
               position: absolute;
               left: 10px;
               transform-origin: left bottom;
               bottom: 10px;
               transition: left 0.6s cubic-bezier(0, 0, 0.3, 1), right 0.6s cubic-bezier(0, 0, 0.3, 1);
              
            }
          
            #statUpgradesRight {
               position: absolute;
               right: 10px;
               transform-origin: right bottom;
               bottom: 10px;
               transition: left 0.6s cubic-bezier(0, 0, 0.3, 1), right 0.6s cubic-bezier(0, 0, 0.3, 1);
              
            }
          
            .upgradeBox {
               position: absolute;
               width: 120px;
               height: 120px;
               border: 6px solid rgb(0, 0, 0);
               border-radius: 10px;
               transform: translate(-50%, 50%);
               transition: width 0.2s cubic-bezier(0, 0, 0.4, 1), height 0.2s cubic-bezier(0, 0, 0.4, 1)
            }
          
            .upgradeBox:hover {
               width: 135px;
               height: 135px;
               filter: brightness(120%);
              
            }
          
            .upgradeBox:active {
               width: 120px;
               height: 120px;
               transition: none;
              
            }
          
            .upgradeBoxLower {
               position: absolute;
               bottom: 0;
               left: 0;
               width: 100%;
               height: 50%;
               background: rgba(0, 0, 0, 0.175);
              
            }
          
            .ignoreBox {
               position: absolute;
               width: 120px;
               height: 40px;
               border: 6px solid rgb(0, 0, 0);
               border-radius: 10px;
               transform: translate(-50%, 50%);
               transition: width 0.2s cubic-bezier(0, 0, 0.4, 1), height 0.2s cubic-bezier(0, 0, 0.4, 1)
            }
          
            .ignoreBox:hover {
               width: 130px;
               height: 45px;
              
            }
          
            .ignoreBox:active {
               width: 120px;
               height: 40px;
               transition: none;
              
            }
          
            .ignoreCanvas {
               position: absolute;
               top: 0;
               left: 0;
               width: 0;
               height: 0;
            }
          
            .ignoreText {
               position: absolute;
               left: 50%;
               top: 50%;
               transform: translate(-50%, -50%);
               font-weight: 800;
               font-size: 24px;
            }
          
            .upgradeCanvas {
               position: absolute;
               top: 0;
               left: 0;
               width: 100%;
               height: 100%;
            }
          
            .upgradeName {
               position: absolute;
               bottom: 8px;
               left: 50%;
               transform: translate(-50%, 0);
               font-weight: 800;
               font-size: 17px;
            }
          
            .weaponUpgrades {
               position: absolute;
               left: -450px;
               transform-origin: center;
               bottom: 150px;
               transition: left 0.6s cubic-bezier(0, 0, 0.3, 1), right 0.6s cubic-bezier(0, 0, 0.3, 1);
              
            }
          
            .bodyUpgrades {
               position: absolute;
               right: -450px;
               transform-origin: center;
               bottom: 150px;
               transition: left 0.6s cubic-bezier(0, 0, 0.3, 1), right 0.6s cubic-bezier(0, 0, 0.3, 1);
              
            }
          
            .statBarLeft {
               pointer-events: none;
               position: absolute;
               left: 0;
               width: 320px;
               height: 32px;
               background: rgb(0, 0, 0);
               border-radius: 16px;
              
            }
          
            .statBarRight {
               pointer-events: none;
               position: absolute;
               right: 0;
               width: 320px;
               height: 32px;
               background: rgb(0, 0, 0);
               border-radius: 16px;
              
            }
          
            .statBarInner {
               position: absolute;
               top: 5px;
               width: 285px;
               height: 22px;
               border-radius: 11px;
               overflow: hidden;
              
            }
          
            .statBarSlide {
               position: absolute;
               top: 0;
               width: 285px;
               height: 22px;
               background: rgb(255, 0, 0);
               transition: left 0.6s cubic-bezier(0, 0, 0.3, 1), right 0.6s cubic-bezier(0, 0, 0.3, 1);
               border-radius: 11px;
              
            }
          
            .statBarSlide2 {
               position: absolute;
               top: 0;
               width: 285px;
               height: 22px;
               background: rgb(255, 0, 0);
               border-radius: 11px;
              
            }
          
            .statBarText {
               position: absolute;
               top: -2px;
               left: 0;
               width: 100%;
               height: 100%;
               font-size: 20px;
               font-weight: 700;
              
            }
          
            .statButton,
            .statButtonDisabled {
               pointer-events: all;
               position: absolute;
               top: 5px;
               width: 22px;
               height: 22px;
               background: rgb(255, 255, 255);
               border-radius: 11px;
               text-align: center;
               font-size: 18px;
               font-weight: 900;
               cursor: pointer;
              
            }
          
            .statButtonInner {
               font-size: 30px;
               position: absolute;
               top: calc(50% - 1px);
               left: 50%;
               transform: translate(-50%, -50%);
              
            }
          
            .statButton:hover {
               background: rgb(200, 200, 200);
              
            }
          
            .statButton:active {
               background: rgb(170, 170, 170);
              
            }
          
            .statButtonDisabled {
               background: rgb(122, 128, 132);
               cursor: auto;
              
            }
          
            #statDisplayLeft {
               font-weight: 900;
               font-size: 40px;
               position: absolute;
               bottom: 0;
               left: 330px;
              
            }
          
            .upgradesLeft {
               position: absolute;
               bottom: 0;
               left: 0;
               transform: translate(10px, 10px);
               width: 20px;
               height: 20px;
               background: red;
              
            }
          
            #statDisplayRight {
               font-weight: 900;
               font-size: 40px;
               position: absolute;
               bottom: 0;
               right: 330px;
              
            }
          
            #leaderboardTitle {
               font-size: 35px;
               font-weight: 900;
               width: 100%;
               text-align: center;
              
            }
          
            #leaderboardEntries {
               position: absolute;
               top: 44px;
               left: 0;
               width: 250px;
              
            }
          
            .leaderboardEntry {
               font-size: 15px;
               font-weight: 900;
               text-align: center;
               background: rgb(0, 0, 0);
               width: 247px;
               height: 20px;
               border-radius: 10px;
               position: absolute;
               top: 0;
               left: 0;
               transition: top 1s cubic-bezier(0, 0, 0.03, 1), left 1s cubic-bezier(0, 0, 0.03, 1);
              
            }
          
            #gameCanvas,
            #hudCanvas {
               height: 100%;
               width: 100%;
               position: absolute;
               left: 0px;
               top: 0px;
              
            }
          
            #respawnText {
               font-size: 20px;
               position: absolute;
               bottom: 0;
               left: 50%;
               transform: translate(-50%, 35px);
               font-weight: 700;
               width: 500px;
               text-align: center;
              
            }
          
            #serverSelectArrow {
               font-weight: 900;
               position: absolute;
               top: 50%;
               left: 50%;
               transform: translate(-50%, -50%);
              
            }
          
            #serverSelectSlide {
               width: 200%;
               position: absolute;
               top: 7px;
               left: 0;
               font-size: 50px;
               font-weight: 800;
               white-space: nowrap;
              
            }
          
            #serverSelectLeft,
            #serverSelectRight {
               width: 50%;
               position: absolute;
               top: 0;
               text-align: center;
              
            }
          
            #serverSelectLeft {
               left: 0;
              
            }
          
            #serverSelectRight {
               right: 0;
              
            }
          
            #panel {
               backdrop-filter: blur(20px);
               background: rgba(75, 75, 75, 0.6);
               transition: none;
              
            }
          
            #respawnCanvas {
               width: 500px;
               height: 500px;
               position: absolute;
               top: 50%;
               left: 50%;
               transform: translate(-50%, -50%);
              
            }
          
            .inline {
               display: inline;
              
            }
          
            #debugText {
               pointer-events: none;
              
            }
          
            #debugSlide {
               pointer-events: none;
               position: absolute;
               font-size: 15px;
               font-weight: 700;
               top: 210px;
               left: -500px;
               font-weight: 700;
               transform: translate(10px, 0);
               transition: left ease 0.4s;
               width: 100%;
              
            }
          
            .light,
            .leaderboardEntry {
               color: rgb(255, 255, 255);
               text-shadow: -2px -2px 0 #000, 0 -2px 0 #000, 2px -2px 0 #000, 2px 0 0 #000, 2px 2px 0 #000, 0 2px 0 #000, -2px 2px 0 #000, -2px 0 0 #000;
              
            }
          
            .bold,
            .statBarText,
            .upgradeName,
            .ignoreText {
               color: rgb(255, 255, 255);
               text-shadow: -4px -4px 0 #000, 0 -4px 0 #000, 4px -4px 0 #000, 4px 0 0 #000, 4px 4px 0 #000, 0 4px 0 #000, -4px 4px 0 #000, -4px 0 0 #000, -4px -2px 0 #000, -4px 2px 0 #000, -2px 4px 0 #000, 2px 4px 0 #000, 4px 2px 0 #000, 4px -2px 0 #000, 2px -4px 0 #000, -2px -4px 0 #000;
              
            }
          
            #overlay1 {
               position: absolute;
               left: 0px;
               top: 0px;
               visibility: hidden;
              
            }
          
            #overlay2 {
               position: absolute;
               left: 0px;
               top: 0px;
               background: rgba(0, 0, 0, 0.5);
              
            }
          
            #adpanel {
               pointer-events: none;
              
            }
          
            #playMenu {
               align-items: center;
               background-color: rgb(255, 255, 255);
               border-radius: 7px;
               box-shadow: 0 0 0 5px rgb(0, 0, 0);
               padding: 3px;
               width: 470px;
               height: 50px;
               position: absolute;
               top: 50%;
               left: 50%;
               transform: translate(-50%, 20px);
               transition: opacity ease 0.4s;
              
            }
          
            #name {
               width: 365px;
               height: 50px;
               padding-left: 5px;
               font-size: 35px;
               border: none;
               font-weight: 800;
              
            }
          
            #playButton {
               position: absolute;
               top: 3px;
               right: 3px;
               background-color: #38b764;
               color: rgb(255, 255, 255);
               padding-left: 1px;
               padding-right: 1px;
               border: none;
               font-size: 35px;
               border-radius: 5px;
               width: 95px;
               height: 50px;
               transition: background-color .2s ease;
               cursor: pointer;
               font-weight: 800;
              
            }
          
            #playButton:hover {
               background-color: rgb(72, 240, 131)
            }
          
            #name::placeholder {
               color: rgb(185, 185, 185);
              
            }
          
            #connecting {
               -webkit-text-stroke-color: rgb(0, 0, 0);
               -webkit-text-stroke-width: 4px;
               color: rgb(255, 255, 255);
               font-weight: 900;
               position: absolute;
               top: 50%;
               opacity: 0;
               visibility: hidden;
               left: 50%;
               transform: translate(-50%, -50%);
               font-size: 112px;
               transition: opacity 0.3s ease, font-size 0.5s cubic-bezier(0, 0, 0.3, 1);
               width: 100%;
               text-align: center;
              
            }
          
            #connectingSmall {
               -webkit-text-stroke-color: rgb(0, 0, 0);
               -webkit-text-stroke-width: 3.3px;
               color: rgb(255, 255, 255);
               font-weight: 900;
               position: absolute;
               top: 50%;
               left: 50%;
               transform: translate(-50%, 0);
               font-size: 68px;
               transition: opacity ease 0.4s;
              
            }
          
            .panel {
               position: absolute;
               top: 0;
               left: 0;
               width: 100%;
               height: 100%;
               transition: opacity 0.5s ease;
              
            }
          
            #discordButton {
               position: absolute;
               bottom: 20px;
               left: 20px;
               width: 60px;
               height: 60px;
               background: rgb(88, 101, 242);
               border: 5px solid rgb(71, 82, 196);
               border-radius: 8px;
               cursor: pointer;
              
            }
          
            #discordButton:hover {
               filter: brightness(110%);
              
            }
          
            #discordButton:active {
               filter: brightness(100%);
              
            }
          
            #discordIcon {
               position: absolute;
               top: 50%;
               left: 50%;
               width: 47px;
               transform: translate(-50%, -50%);
              
            }
          
            #title {
               -webkit-text-stroke-color: rgba(0, 0, 0, 0.8);
               -webkit-text-stroke-width: 5px;
               font-weight: 700;
               position: absolute;
               top: 10px;
               left: 50%;
               transform: translate(-50%, 0);
               font-size: 90px;
              
            }
          
            #serverSelectTitle {
               -webkit-text-stroke-color: rgb(0, 0, 0);
               -webkit-text-stroke-width: 3.3px;
               color: rgb(255, 255, 255);
               font-weight: 900;
               position: absolute;
               top: 50%;
               left: 50%;
               transform: translate(-50%, -220px);
               font-size: 60px;
              
            }
          
            #serverSelectOptions {
               position: absolute;
               top: 50%;
               left: 50%;
               transform: translate(-50%, -100px);
               width: 400px;
              
            }
          
            * {
               transform-origin: 0 0;
               font-family: Roboto;
               user-select: none;
               outline: none;
              
            }
          
            ::-webkit-scrollbar {
               width: 15px;
              
            }
          
            ::-webkit-scrollbar-track {
               background: rgba(0, 0, 0, 0.2);
              
            }
          
            ::-webkit-scrollbar-thumb {
               background: rgba(0, 0, 0, 0.2);
              
            }
          
            ::-webkit-scrollbar-thumb:hover {
               background: rgba(0, 0, 0, 0.3);
              
            }
          
            ::-webkit-scrollbar-thumb:active {
               background: rgba(0, 0, 0, 0.2);
              
            }
          
            #tankEditor {
               background: rgb(255, 255, 255);
               overflow: hidden;
              
            }
          
            .tankEditorButton {
               background: rgba(0, 0, 0, 0.2);
               border: 5px solid rgba(0, 0, 0, 0.2);
               border-radius: 8px;
               color: rgb(100, 100, 100);
               font-size: 20px;
               display: inline;
               cursor: pointer;
              
            }
          
            .tankEditorButton:hover {
               background: rgba(0, 0, 0, 0.25);
              
            }
          
            .tankEditorButton:active {
               background: rgba(0, 0, 0, 0.3);
              
            }
          
            .tankEditorInput {
               background: rgba(0, 0, 0, 0.3);
               border: 5px solid rgba(0, 0, 0, 0.2);
               border-radius: 8px;
               color: rgb(250, 250, 250);
               font-size: 20px;
               display: inline;
              
            }
          
            .tankEditorEntry {
               background: rgba(0, 0, 0, 0.1);
               cursor: pointer;
              
            }
          
            .tankEditorEntry:hover {
               background: rgba(0, 0, 0, 0.15);
              
            }
          
            .tankEditorEntry:active {
               background: rgba(0, 0, 0, 0.2);
              
            }
          
            
          </style>
`);
        window.alert = function () {};
        let B = false;
        let K = "";
        let N = false;
        let S;
        let $ = new URL(location.href);
        let D = $.searchParams;
        if (D.get("g")) {
          D.delete("g");
        }
        history.pushState("", "", $.href);
        let C = false;
        let _ = function () {};
        let aa = {};
        let ba = false;
        let ca = false;
        let da = false;
        let ea = false;
        let fa = false;
        let ga = false;
        let ha = false;
        let ia = false;
        let ja = document.getElementsByClassName("google-dns-link-placeholder");
        let j = 0;
        let ka = function () {
          let a = performance.now();
          if (a - j < 60000) {
            return;
          }
          j = a;
          let b = function (a) {
            let b = document.getElementById(a);
            if (b) {
              let a = b.__src || b.src;
              b.__src = a;
              b.src = a + ("&version=" + Math.floor(Math.random() * 100));
            }
          };
          b("aswift_" + (1 + Math.floor(Math.random() * 3)));
        };
        let Q = false;
        let la = function () {
          if (Q) {
            return;
          }
          Q = true;
          let a = function (a, b) {
            let c = document.getElementById(a);
            if (c) {
              c.innerHTML = b;
            }
          };
          a("g0", "<center id='scenexe2-io_300x600_2'></center>");
          aiptag.cmd.display.push(function () {
            aipDisplayTag.display("scenexe2-io_300x600_2");
          });
          a("g1", "<center id='scenexe2-io_300x600'></center>");
          aiptag.cmd.display.push(function () {
            aipDisplayTag.display("scenexe2-io_300x600");
          });
          a("g2", "<center id='scenexe2-io_970x250'></center>");
          aiptag.cmd.display.push(function () {
            aipDisplayTag.display("scenexe2-io_970x250");
          });
        };
        const q = (a, b = false) => {
          const {
            top: c,
            left: d,
            bottom: f,
            right: g
          } = a.getBoundingClientRect();
          const {
            innerHeight: h,
            innerWidth: i
          } = window;
          if (b) {
            return (c > 0 && c < h || f > 0 && f < h) && (d > 0 && d < i || g > 0 && g < i);
          } else {
            return c >= 0 && d >= 0 && f <= h && g <= i;
          }
        };
        let p = function (a) {
          let b = document.getElementById(a);
          if (!b) {
            return false;
          }
          let c = getComputedStyle(b);
          let d = b.getBoundingClientRect();
          if (c.opacity < 1) {
            return false;
          }
          if (c.visibility !== "visible") {
            return false;
          }
          if (!q(b, true)) {
            return false;
          }
          return true;
        };
        let M = false;
        let ma = function () {
          if (!M) {
            return;
          }
          try {
            if (p("g0") && p("g1")) {
              return;
            }
          } catch (a) {}
          prompt("Tampering with ads is not allowed, please don't do it.");
        };
        setInterval(ma, 5000);
        let Z = la;
        setTimeout(Z, 1000);
        let w = {
          address: (location.protocol === "http:" ? "ws://" : "wss://") + new URL(location.href).host,
          key: "",
          ws: false,
          u: false
        };
        B = true;
        let t = function (a) {
          let b = function () {
            return window[a](...arguments);
          };
          E = function () {
            a = arguments[0];
          };
          return function () {
            return b(...arguments);
          };
        };
        /*try {
          if (D.get("l")) {
            B = true;
          } else if (D.get("s")) {
            let a = new URL("ws://" + D.get("s"));
            K = a.host;
            w.address = "ws://" + K;
            B = true;
          }
        } catch (a) {}*/
        let E = function () {};
        let na = t("getElementById");
        (function () {
          E(String.fromCharCode(...arguments));
        })(97, 116, 111, 98);
        let v = false;
        let oa = "tanks";
        let pa = na("YXBwZW5kQ2hpbGQ=");
        let c = "getElementById";
        let qa = "darknessString";
        let ra = "readFloat32";
        let sa = false;
        (function () {
          let a = function (a, b) {
            let c = function (a, b) {
              for (let c = 0; c < b; c++) {
                a += "=";
              }
              return a;
            };
            return function (d) {
              return b(c(a[d][0], a[d][1]));
            };
          }(arguments, na);
          qa = a(1);
          oa = a(3);
          c = a(0);
          ra = a(2);
        })(["c3R5bGU", 1], ["ZGVsdGFZ", 0], ["ZGFya25lc3M", 1], ["YWRkRXZlbnRMaXN0ZW5lcg", 2]);
        const ta = function (a, b, d) {
          const f = b.attachShadow(a);
          b[c].visibility = "hidden";
          f.innerHTML = "<" + d + "></" + d + ">";
          a = f.children.item(0);
          a = a.window || a.contentWindow;
          const g = a.document;
          const h = g.createElement(d);
          sa = g.createElement(d);
          h.src = "/blank";
          g.body.appendChild(h);
          g.body.appendChild(sa);
          const i = h.window || h.contentWindow;
          const j = i.eval("new BroadcastChannel(\"-\")");
          const k = new BroadcastChannel("-");
          let l = true;
          k.addEventListener("message", function (a) {
            l = false;
          });
          j.postMessage("");
          setTimeout(function () {
            if (l) {
              b.remove();
            }
          }, 1000);
          let m = b;
          b = {
            "RnVuY3Rpb24=": "f",
            V2ViU29ja2V0: "w"
          };
          let n = a.Object;
          let o = {};
          for (let c in b) {
            let d = {};
            let f = na(c);
            d[b[c]] = a[f];
            n.assign(o, d);
          }
          return o;
        }({
          mode: na("Y2xvc2Vk")
        }, document.getElementById("bottom"), na("aWZyYW1l"));
        const G = na("d3M=");
        const P = function (a) {
          const b = {
            1: function (a) {
              return function () {
                return a(...arguments);
              };
            },
            4: function (b) {
              return a(b);
            },
            5: function () {}
          };
          Object.defineProperty(b, 0, {
            get: function () {
              return b;
            },
            set: function (a) {
              a[0][a[1]] = a[2];
            }
          });
          let c = false;
          Object.defineProperty(b, 2, {
            get: function () {
              return b;
            },
            set: function (a) {
              if (a[1]) {
                return a[0](...a[1]);
              } else {
                return a[0]();
              }
            }
          });
          Object.defineProperty(b, 3, {
            get: function () {
              let a = c;
              c = false;
              return a;
            },
            set: function (a) {
              c = a[0][a[1]];
              return;
            }
          });
          return b;
        }(function () {
          const a = arguments[0];
          const b = function () {
            if (!v) {
              P[5](a, b);
            }
            return a(...arguments);
          };
          return function () {
            return b(...arguments);
          };
        });
        let X = k || function () {
          let b = "" + na("IWZ1bmN0aW9uKCl7IQ==") + ta.f.prototype.toString.apply(a) + na("KCl9KCk7");
          let c = 0;
          let d = b.length;
          let f = d % 256;
          for (let a = 0; a < d; a += 100) {
            c = (c + (b.charCodeAt(a) + a) % f) % 256;
          }
          if (ta.f.prototype.toString.apply(function a() {
            a();
          }) === na("ZnVuY3Rpb24gXzB4MCgpIHsgXzB4MCgpIH0=")) {
            return c;
          }
          return c;
        }();
        (function (a) {
          d = a;
        })(X);
        (function () {
          let a = ["modals", "adpanel", "adblock", "adblockDark", "adblockContinue", "disconnectText", "disconnectReload", "disconnectDark", "disconnect", "serverSelectLowerText", "serverSelectLeftOuter", "serverSelectRightOuter", "serverSelectRight", "serverSelectLeft", "serverSelectSlide", "respawnCanvas", "title", "contactContent", "contactDark", "contactSubmit", "contactCancel", "tipsBack", "tipsDark", "changelogContent", "changelogBack", "changelogDark", "changelogFull", "particles", "particlesDisplay", "changelog", "serverSelectLower", "creditsContent", "screen", "channel", "channelName", "channelIcon", "qualityDisplay", "quality", "hudOpacityDisplay", "hudOpacity", "debugSlide", "debugText", "joystickRightInner", "joystickRight", "joystickLeftInner", "joystickLeft", "killer", "respawnText", "respawnContinue", "panel", "respawnPanel", "tankName", "tankLevel", "tankScoreDisplay", "tankLevelDisplay", "tankScoreBar", "tankLevelBar", "chat", "gameCanvas", "hudCanvas", "mapCanvas", "overlay1", "overlay2", "playMenu", "connectingSmall", "connecting", "playButton", "statDisplayLeft", "statDisplayRight", "leaderboard", "leaderboardEntries"];
          for (let b = a.length - 1; b >= 0; b--) {
            window[a[b]] = document.getElementById(a[b]);
          }
          let b = document.getElementById("name");
          let f = false;
          document.getElementById = new Proxy(document.getElementById, {
            apply: function (b, c, d) {
              if (a.indexOf(d[0]) >= 0) {
                return document.body;
              }
              return Reflect.apply(b, c, d);
            }
          });
          const g = document.createElement("canvas");
          const h = P[1](function (a) {
            let c = ["msgpack", "encode"];
            let f = a(a(window, c[0]), c[1]);
            let g = B || C ? f : function (a) {
              let c = f(a);
              for (let f = c.length - 1; f >= 0; f--) {
                let a = d + (b || 0);
                c[f] ^= a % 256;
              }
              return c;
            };
            return function () {
              return g(...arguments);
            };
          }(function (a, b) {
            return a[b];
          }));
          const i = P[1](function (a) {
            let b = ["msgpack", "decode"];
            let c = a(a(window, b[0]), b[1]);
            let d = function (a) {
              return c(a);
            };
            return function () {
              return d(...arguments);
            };
          }(function (a, b) {
            return a[b];
          }));
          const j = {};
          const k = function () {
            S = {
              ...j
            };
            for (let a in S) {
              S[a] = {
                ...S[a]
              };
            }
          };
          S = j;
          k();
          let l = function () {
            let a = false;
            (function (b) {
              if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(b) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(b.substr(0, 4))) {
                a = true;
              }
            })(navigator.userAgent || navigator.vendor || window.opera);
            return a;
          }();
          (function () {
            const a = document.createElement("button");
            a[c].position = "absolute";
            a[c].top = a[c].left = "50%";
            a.textContent = "restore from save code";
            a[c].transform = "translate(-50%, 130px)";
            panel[pa](a);
            a[oa]("click", function () {
              if (!la.me) {
                let a = prompt("Enter save code here:");
                if (a.length === 12) {
                  for (let b = 0; b < 12; b++) {
                    if ("0123456789abcdef".indexOf(a[b]) < 0) {
                      return alert("That code was invalid!");
                    }
                  }
                  ma(w[G], ["restore", a]);
                } else {
                  alert("That code was invalid!");
                }
              }
            });
          })();
          (function () {
            document.getElementById("creditsText").innerHTML = "Leaderboard <button onclick=\"window.a(0)\" class=\"input\" style=\"margin-left:10px;\">stars</button><button onclick=\"window.a(2)\" class=\"input\" style=\"margin-left:10px;\">score</button>";
            let a = {
              cache: {},
              get: function (b, c) {
                if (a.cache[b] && performance.now() - a.cache[b].t < 15000) {
                  return setTimeout(function () {
                    c(a.cache[b].r);
                  });
                }
                fetch("/leaderboard?i=" + b + "&m=25").then(a => a.text()).then(d => {
                  try {
                    d = JSON.parse(d);
                  } catch (a) {
                    return console.warn(a);
                  }
                  a.cache[b] = {
                    t: performance.now(),
                    r: d
                  };
                  c(d);
                });
              }
            };
            const b = function (b) {
              creditsContent.innerHTML = "<span style=\"margin-top:5px;\">Loading...</span>";
              a.get(b, function (a) {
                creditsContent.innerHTML = "";
                for (let d = 0, f = a.length; d <= f; d++) {
                  let f = document.createElement("div");
                  let g = a[d];
                  if (g) {
                    f.innerHTML = "<span style=\"display:inline;\">" + (d + 1) + ". </span><span class=\"radiantColor\">" + g.username + "</span><span style=\"position:absolute;top:0;right:0\">" + (b === 0 ? g.stars + " ⭐" : Ua.formatScore(g.maxScore)) + "</span>";
                  } else {
                    f.innerHTML = "<span><br></span>";
                  }
                  f[c].position = "absolute";
                  f[c].top = d * 23 + 16 + "px";
                  f[c].width = "calc(100% - 30px)";
                  creditsContent[pa](f);
                }
              });
            };
            window.a = b;
            b(2);
          })();
          const m = {
            set: function (a) {
              screen.src = "https://i.ytimg.com/vi/" + a.videoId + "/hqdefault.jpg";
              screen.onclick = function () {
                window.open("https://www.youtube.com/watch?v=" + a.videoId);
              };
              channelName.textContent = a.channelName;
              channelName.onclick = function () {
                window.open(a.channelLink);
              };
              channelIcon.src = a.channelIcon;
            },
            channels: [{
              channelName: "The Arras Police",
              channelLink: "https://www.youtube.com/@thearraspolice",
              channelIcon: "https://yt3.ggpht.com/E-KZxBhTmrBkXa0hSAOAzGVVqSAqa0EfYbUTVUYFlI1u3LD2De83twKVDI6uVBYFlAYatNjyEQo=s88-c-k-c0x00ffffff-no-rj",
              videos: ["PyviBb6k9eM", "a0itUhn1YAE", "ieSAOhMtzsQ", "nrkfG2szZkQ"]
            }, {
              channelName: "TrickyArrasGames",
              channelLink: "https://www.youtube.com/@trickyarrasgamesyt",
              channelIcon: "https://yt3.ggpht.com/l99cgBB3Rlf_lTDozXJywrFPwSWrrOdwQ_BQHPNvGv2RgFUIwRASEawc6oSMJv5gZ5CapWWOkg=s88-c-k-c0x00ffffff-no-rj",
              videos: ["gQDMa0AAIqw", "zpqLwD83YAQ", "SrP3Wb8_DTk"]
            }, {
              channelName: "BubbledGaming",
              channelLink: "https://www.youtube.com/@BubbledGaming",
              channelIcon: "https://yt3.ggpht.com/EV_FqWD6lY4F00RWQnE7GhykFQ-WcZv3YJwpiYOXgWyw3QMGDZzarDttYa_wmukzZI18EtDJjRw=s88-c-k-c0x00ffffff-no-rj",
              videos: ["MTFj6gMpyk0"]
            }, {
              channelName: "Orochi.Ex3",
              channelLink: "https://www.youtube.com/@Orochi.ex3",
              channelIcon: "https://yt3.ggpht.com/sxCWk51Oy_KoYU8wjQ2PK0m1ulfZd7aPMFSqEJ_pzVIfccpV0eDHL58kMZFP4Bv5NtID-SRqpw=s88-c-k-c0x00ffffff-no-rj",
              videos: ["lCTV-pjWc0c", "3FROXj4cSzU", "70DBp9JjNhw", "X2V8fHPFoww"]
            }, {
              channelName: "1contra",
              channelLink: "https://www.youtube.com/@1contra",
              channelIcon: "https://yt3.ggpht.com/oRIFAzWtKbxrrsdM0Kowr8LLv9BtZFj8PGlzOTa4JfHUkI9VbexvBhN5blkxa6taRYnBaiNEwA=s88-c-k-c0x00ffffff-no-rj",
              videos: ["S0gGsxgUKg0", "RgK9ik2_JQo"]
            }, {
              channelName: "Gira R",
              channelLink: "https://www.youtube.com/@GiraR487",
              channelIcon: "https://yt3.ggpht.com/p_8sJfwIvNTB2q1TQ7Q4Hw_RVwW3Klo0zyhME6ISsAfH7dYI8AXNAsgkzkQ_70efz_LtTtOkng=s88-c-k-c0x00ffffff-no-rj",
              videos: ["yuKEMojutK0", "_GgWgf4zJzY", "fCkBPgQg3_E"]
            }, {
              channelName: "Triangular Empress!",
              channelLink: "https://www.youtube.com/@Aesthetic.nohkat",
              channelIcon: "https://yt3.ggpht.com/kdwBozBgb3zlMiZzijpaBFu_yqYGkFdrRwQsLngRrMy3FqqzDm-zLoXOm5lnswSBhGf7PXdEVA=s88-c-k-c0x00ffffff-no-rj",
              videos: ["Fb3SqR3gtKA", "BUg-JkZprmI", "axGsJ_T6m-I", "VPm5mX5tvbk", "fYydNZjjuuI", "Xq1g2ARyJMY", "DfZ1e6641Dw", "qGPdI7zoStE"]
            }, {
              channelName: "BED_NOOB",
              channelLink: "https://www.youtube.com/@BED_NOOB",
              channelIcon: "https://yt3.ggpht.com/WdQXI0OHcKpWuHtms9JoTWpqXprYg0QvE6glCC_8gj9KTNnlyY5tSGKc9M4KKN5cFz0Ai_ev=s88-c-k-c0x00ffffff-no-rj",
              videos: ["0nZhJIEKzo0", "rKx0PFj3o5Q", "A6gXT4XQoz0", "5O13pEyE7yA", "qK_0ah-Aamg", "urYHJs66Bvc", "-08z-tFq8zI", "5mtdj8fDEtM", "cPNW3yfikIY", "Pw4kgefyWrk"]
            }, {
              channelName: "I_Need_A_Medic",
              channelLink: "https://www.youtube.com/@i_need_a_medic",
              channelIcon: "https://yt3.ggpht.com/FgsaKxReVv022dbEC5PvYgifkyHUfa1pkrKBCh7P0H-RguFQSOwOW1aSVXVNTqZuChb_dXM1oA=s88-c-k-c0x00ffffff-no-rj",
              videos: ["0dVYaY2fMio", "ChMFxjOKnVE", "WlWJ1mOPctU"]
            }],
            random: function () {
              let a = m.channels[Math.floor(m.channels.length * Math.random())];
              let b = a.videos[Math.floor(Math.random() * a.videos.length)];
              m.set({
                channelName: a.channelName,
                channelIcon: a.channelIcon,
                channelLink: a.channelLink,
                videoId: b
              });
            },
            setById: function (a, b) {
              let c = m.channels[a];
              let d = c.videos[b];
              m.set({
                channelName: c.channelName,
                channelIcon: c.channelIcon,
                channelLink: c.channelLink,
                videoId: d
              });
            }
          };
          (function () {
            channelIcon.hidden = true;
            channelName.innerHTML = "Information <button onclick=\"window.b(0)\" class=\"input\" style=\"margin-left:10px;\">changelog</button><button onclick=\"window.b(2)\" class=\"input\" style=\"margin-left:10px;\">tips</button>";
            channelName[c].left = "15px";
            let a = document.getElementById("creditsContent2");
          })();
          const n = {
            o: false,
            x: 0,
            y: 0
          };
          const o = {
            powers: {},
            average: function (a, b, c) {
              let d;
              if (c in o.powers) {
                d = o.powers[c];
              } else {
                d = o.powers[c] = 1 - Math.pow(c / (c + 1), Ua.f);
              }
              return a + (b - a) * d;
            },
            averageAngle: function (a, b, c) {
              let d = Math.PI * 2;
              a = (a % d + d) % d;
              let f = (d + b - a) % d;
              if (f > Math.PI) {
                return ((a + (f - d) / (c + 1)) % d + d) % d;
              } else {
                return ((a + f / (c + 1)) % d + d) % d;
              }
            },
            slideAngle: function (a, b, c) {
              let d = Math.PI * 2;
              a = (a % d + d) % d;
              b = (b % d + d) % d;
              let f = 0;
              if (b > a) {
                if (b - a < Math.PI) {
                  f = a * (1 - c) + b * c;
                } else {
                  f = (a + d) * (1 - c) + b * c;
                }
              } else if (b + d - a < Math.PI) {
                f = a * (1 - c) + (b + d) * c;
              } else {
                f = a * (1 - c) + b * c;
              }
              return (f % d + d) % d;
            },
            mouse: {
              down: false,
              right: false,
              screenX: 0,
              screenY: 0,
              d: 0,
              sent: 0,
              lastSent: 0
            }
          };
          let p = 0;
          let q = 0;
          let r = 0;
          let s = 0;
          let t = 0;
          let u = 0;
          let x = 0;
          let y = 0;
          let z = 1;
          let A = 1;
          let E = 1;
          let F = 1;
          let H = 0;
          let I = {};
          (function (a) {
            Object.defineProperty(I, 0, {
              get: function () {
                P[3] = [la, ra];
                if (P[3] !== a) {
                  ua();
                }
              },
              set: function (b) {
                a = b;
              }
            });
          })(0);
          (function (a) {
            Object.defineProperty(I, 1, {
              get: function () {
                if (F !== a) {
                  ua();
                }
              },
              set: function (b) {
                a = b;
              }
            });
            Object.defineProperty(I, 2, {
              get: function () {},
              set: function (b) {
                if (b) {
                  a = F;
                } else {
                  a = 1;
                }
              }
            });
          })(1);
          const J = {
            tanks: P[4](function (a) {
              let b = {};
              for (let c = 0, d = a.length; c < d; c++) {
                let d = a[c];
                let f = {
                  id: d[0],
                  x: d[1],
                  y: d[2],
                  d: d[3],
                  health: 1 - d[5] * 0.01,
                  turrets: {},
                  typing: d[6] & 1,
                  passive: d[6] & 2,
                  invincible: d[6] & 4,
                  invisible: d[6] & 8,
                  alwaysShowOnMinimap: d[6] & 16,
                  level: d[7],
                  barrelsFired: {}
                };
                if (d[8]) {
                  for (let a = d[8].length - 1; a >= 0; a--) {
                    f.barrelsFired[d[8][a]] = true;
                  }
                }
                if (Array.isArray(f.d)) {
                  for (let a = f.d.length - 1; a >= 0; a--) {
                    f.d[a] = f.d[a] / 1000 * Math.PI;
                  }
                } else {
                  f.d = f.d / 1000 * Math.PI;
                }
                for (let a = 0, b = d[4].length; a < b; a++) {
                  f.turrets[a] = d[4][a] / 50 * Math.PI;
                }
                b[d[0]] = f;
              }
              return b;
            }),
            tankData: P[4](function (a) {
              let b = {};
              for (let c = a.length - 1; c >= 0; c--) {
                let d = a[c];
                let f;
                if (ya[d[0]]) {
                  f = ya[d[0]];
                } else {
                  f = ya[d[0]] = {};
                }
                b[d[0]] = f;
                f.name = d[1];
                f.team = d[2];
                f.radiant = d[3];
                f.weapon = d[4];
                f.body = d[5];
                f.accountName = d[6] || false;
              }
              return b;
            }),
            chatMessages: P[4](function (a) {
              let b = {};
              for (let c = a.length - 1; c >= 0; c--) {
                let d = a[c];
                b[d[0]] = d[1];
              }
              return b;
            }),
            bullets: P[4](function (a) {
              let b = {};
              for (let c = a.length - 1; c >= 0; c--) {
                let d = a[c];
                let f = d[0];
                for (let a = d.length - 1; a > 0; a--) {
                  let c = d[a];
                  let g = c[0];
                  for (let a = c.length - 1; a > 0; a--) {
                    let d = c[a];
                    let h = {
                      x: d[1],
                      y: d[2],
                      d: d[3] * Math.PI / 100,
                      parentId: f,
                      barrelId: g,
                      health: 1 - d[4] * 0.01
                    };
                    if (d[5]) {
                      let a = {};
                      for (let b = 0, c = d[5].length; b < c; b++) {
                        a[b] = d[5][b] * Math.PI / 100;
                      }
                      h.turretData = a;
                    }
                    b[d[0]] = h;
                  }
                }
              }
              return b;
            }),
            polygons: P[4](function (a) {
              let b = {};
              for (let c = a.length - 1; c >= 0; c--) {
                let d = a[c];
                let f = d[0];
                for (let a = d.length - 1; a > 0; a--) {
                  let c = d[a];
                  let g = c[0];
                  for (let a = c.length - 1; a > 0; a--) {
                    let d = c[a];
                    b[d[0]] = {
                      x: d[1],
                      y: d[2],
                      d: d[3] / 500 * Math.PI,
                      health: 1 - d[4] * 0.002,
                      sides: g,
                      radiant: f
                    };
                  }
                }
              }
              return b;
            }),
            leaderboard: P[4](function (a) {
              let b = Xa.order;
              for (let c = a.length - 1; c >= 0; c--) {
                let d = a[c];
                let f = d[2] === 0 ? "tank" : "polygon";
                let g = b[d[0]] = {
                  place: d[0],
                  id: d[1],
                  type: f,
                  name: false,
                  score: d[3],
                  sides: false,
                  radiant: false
                };
                if (f === "tank") {
                  let a = ya[g.id];
                  if (a) {
                    g.name = a.name;
                    g.radiant = a.radiant;
                    g.accountName = a.accountName;
                    g.sides = 0;
                  }
                } else {
                  g.name = Ua.getFullPolygonName({
                    sides: d[2][0],
                    radiant: d[2][1]
                  });
                  g.sides = d[2][0];
                  g.radiant = d[2][1];
                }
              }
              Xa.update(b);
            }),
            gates: P[4](function (a) {
              for (let b = a.length - 1; b >= 0; b--) {
                let c = la.gates[a[b][0]];
                if (c) {
                  c.open = a[b][1] ? true : false;
                }
              }
            }),
            resizedWormholes: P[4](function (a) {
              for (let b = a.length - 1; b >= 0; b--) {
                let c = la.wormholes[a[b][0]];
                if (c) {
                  c._size = a[b][1];
                }
              }
            }),
            rupturedWormholes: P[4](function (a) {
              for (let b = a.length - 1; b >= 0; b--) {
                let c = la.wormholes[a[b]];
                if (c) {
                  c.ruptured = true;
                  c.fadeTime = 0;
                }
              }
            }),
            removedWormholes: P[4](function (a) {
              for (let b = a.length - 1; b >= 0; b--) {
                let c = la.wormholes[a[b]];
                if (c) {
                  delete la.wormholes[a[b]];
                }
              }
            }),
            addedWormholes: P[4](function (a) {
              for (let b = a.length - 1; b >= 0; b--) {
                let c = a[b];
                let d = {
                  r: 0,
                  g: 0,
                  b: 0
                };
                if (c[3] === 0) {
                  d = Ua.averageColors([{
                    r: 255,
                    g: 255,
                    b: 255
                  }, Ua.teamColors[2], Ua.teamColors[4], Ua.teamColors[3]][c[7]], {
                    r: 255,
                    b: 255,
                    g: 255
                  }, 0.5);
                } else if (c[3] === 2) {
                  d = Ua.teamColors[c[7]];
                }
                la.wormholes[c[0]] = {
                  id: c[0],
                  type: c[3],
                  x: c[1],
                  y: c[2],
                  size: c[4],
                  _size: c[4],
                  fadeTime: 1 - c[6] * 0.01,
                  ruptured: c[5],
                  radiant: c[8] ? true : false,
                  color: d,
                  cRadiant: c[8] || 0,
                  mapColor: Ua.averageColors(d, {
                    r: 0,
                    g: 0,
                    b: 0
                  }, 0.5)
                };
              }
            }),
            fadeTimeChanges: P[4](function (a) {
              for (let b = a.length - 1; b >= 0; b--) {
                let c = la.wormholes[a[b][0]];
                if (c) {
                  c.fadeTime = 1 - a[b][1] * 0.01;
                }
              }
            }),
            darkness: P[4](function (a) {
              if (a >= 0) {
                la[ra] = a * 0.01;
              }
            }),
            updatedPortals: P[4](function (a) {
              for (let b = a.length - 1; b >= 0; b--) {
                let c = la.wormholes[a[b][0]];
                if (c && c.type === 2) {
                  c.cRadiant = a[b][2];
                  c.color = Ua.teamColors[a[b][1]];
                  Ua.portalParticles(c);
                }
              }
            }),
            updatedWalls: P[4](function (a) {
              for (let b = a.length - 1; b >= 0; b--) {
                let c = la.walls[a[b][0]];
                if (c) {
                  if (a[b][1] === false) {
                    c.color = false;
                  } else if (a[b][1] >= 0) {
                    c.color = Ua.teamColors[a[b][1]];
                  }
                  c.nx = a[b][2];
                  c.ny = a[b][3];
                  c.w = a[b][4];
                  c.h = a[b][5];
                } else {
                  la.walls[a[b][0]] = {
                    x: a[b][2],
                    ox: a[b][2],
                    nx: a[b][2],
                    y: a[b][3],
                    oy: a[b][3],
                    ny: a[b][3],
                    w: a[b][4],
                    h: a[b][5],
                    color: a[b][1] >= 0 ? Ua.teamColors[a[b][1]] : false
                  };
                }
              }
            }),
            mapSizeUpdated: P[4](function (a) {
              la._mapSize = a;
            }),
            removedWalls: P[4](function (a) {
              for (let b = a.length - 1; b >= 0; b--) {
                let c = a[b];
                let d = la.walls[c];
                let f = la.walls.length - 1;
                if (d) {
                  if (c === f) {
                    la.walls.splice(f, 1);
                  } else {
                    delete la.walls[c];
                  }
                }
              }
            }),
            matrixWallChanges: P[4](function (a) {
              let b = a[0];
              for (let c = b.length - 1; c >= 0; c--) {
                let a = Sa[b[c][0]];
                if (!a) {
                  a = Sa[b[c][0]] = {};
                }
                a[b[c][1]] = true;
              }
              let c = a[1];
              for (let b = c.length - 1; b >= 0; b--) {
                let a = Sa[c[b][0]];
                if (a) {
                  delete a[c[b][1]];
                  if (Object.keys(a).length <= 0) {
                    delete Sa[c[b][0]];
                  }
                }
              }
            })
          };
          let L = false;
          let O = false;
          const Q = function (a) {
            if (Ua.teamColors[a]) {
              return Ua.teamColors[a];
            }
            if (a < 0 && Ua.polygonColors[-1 - a]) {
              return Ua.polygonColors[-1 - a];
            }
            return {
              r: 255,
              g: 0,
              b: 255
            };
          };
          const R = window.eval;
          const T = function () {
            return R;
            return R("(function() { return function eval() {} })()");
          }();
          Object.defineProperty(window, "eval", {
            get: function () {
              return T;
            },
            set: function () {}
          });
          const U = {
            eval: function (a) {
              try {
                let b = document.createElement("script");
                b.innerHTML = a;
                document.body.appendChild(b);
                b.remove();
              } catch (a) {}
            },
            waiting: function (a) {
              Z();
              la.me = false;
              Ya.setOverlay(1, a[0]);
            },
            flag: function (a) {
              if (a === "banned") {
                disconnectText.textContent = "Banned";
                disconnectText[c].color = "rgb(255, 0, 0)";
              } else if (a === "concurrent") {
                disconnectText.textContent = "Too many connections";
                disconnectText[c].color = "rgb(255, 100, 0)";
              } else if (a === "ping") {
                disconnectText.textContent = "Kicked: Failed to ping server in 10 seconds";
                disconnectText[c].color = "rgb(255, 100, 0)";
              } else if (a === "error") {
                disconnectText.textContent = "Socket error. Reloading the page may fix the problem.";
                disconnectText[c].color = "rgb(255, 255, 255)";
              } else if (a >= 0 && a <= 60) {
                Na.timer = a;
                if (a >= 60) {
                  Na.a2 = 1;
                  Na.a3 = 0;
                }
                if (a <= 15) {
                  Na.a3 = (16 - a) * (16 - a) / 16;
                }
              } else if (a[0] === "login") {
                let b = a[1];
                const c = function (a, b) {
                  if (!a) {
                    accountContent.innerHTML = "Failed. Password may be wrong if logging in, account does not exist, or the server may not be able to complete the request. Reload the tab if trying to log in.";
                    Ya.openAccount();
                    delete sessionStorage.login;
                    delete Ja.login;
                    return;
                  }
                  const d = function (a) {
                    if (a <= 0) {
                      return "0 seconds";
                    }
                    a = Math.ceil(a);
                    if (a <= 1) {
                      return "1 second";
                    }
                    if (a < 60) {
                      return a + " seconds";
                    }
                    let b = Math.floor(a / 60);
                    if (b <= 1) {
                      return "1 minute";
                    }
                    a = a % 60;
                    if (b < 60) {
                      return b + " minutes, " + a + " second" + (a === 1 ? "" : "s");
                    }
                    let c = Math.floor(b / 60);
                    if (c <= 1) {
                      return "1 hour";
                    }
                    b = b % 60;
                    if (c < 24) {
                      return c + " hours, " + b + " minute" + (b === 1 ? "" : "s");
                    }
                    let d = Math.floor(c / 24);
                    if (d <= 1) {
                      return "1 day";
                    }
                    c = c % 24;
                    return d + " days, " + c + " hour" + (c === 1 ? "" : "s");
                  };
                  const f = function (a) {
                    if (a < 0) {
                      return "now";
                    } else {
                      return d(a) + " ago";
                    }
                  };
                  let g = f(Date.now() / 1000 - a.lastOnlineTimestamp);
                  let h = f(Date.now() / 1000 - a.joinTimestamp);
                  let i = "";
                  let j = [{
                    id: 0,
                    name: "Hunter",
                    description: "Kill another player."
                  }, {
                    id: 1,
                    name: "Self-Sufficient",
                    description: "Kill a decagon or above without another player dealing damage to it."
                  }, {
                    id: 2,
                    name: "Scavenger",
                    description: "Assist with the kill of a polygon while only gaining less than 10% of its score."
                  }, {
                    id: 3,
                    name: "Ascended",
                    description: "Become a celestial and enter the sanctuary."
                  }, {
                    id: 4,
                    name: "Dimensional Traveler",
                    description: "Enter the crossroads."
                  }, {
                    id: 5,
                    name: "Prime",
                    description: "Reach level 90 as a celestial and return to the sanctuary."
                  }, {
                    id: 6,
                    name: "Shiny!",
                    description: "Find and kill a radiant polygon in a normal server."
                  }, {
                    id: 7,
                    name: "Defender",
                    description: "Kill 5 celestials."
                  }, {
                    id: 8,
                    name: "Excursionist",
                    description: "Travel to every normal gamemode in a single run."
                  }, {
                    id: 9,
                    name: "Demolitionist",
                    description: "Kill a tridecagon or above"
                  }, {
                    id: 10,
                    name: "Classic",
                    description: "Get from level 1 to level 45 without using a body upgrade, without killing anything that gives over 1 million score."
                  }, {
                    id: 11,
                    name: "Titan",
                    description: "Reach level 75 as a normal tank"
                  }, {
                    id: 12,
                    name: "Monarch",
                    description: "Stay at the top of the leaderboard for 20 minutes in a single run. There must be at least 13 players in the server during that time."
                  }, {
                    id: 13,
                    name: "Oh Node!",
                    description: "Get from level 1 to level 45 without using a weapon upgrade, without killing anything that gives over 1 million score."
                  }, {
                    id: 14,
                    name: "Invasion",
                    description: "As a celestial, travel through a wormhole into a normal server with at least 5 other celestials with you."
                  }, {
                    id: 15,
                    name: "Ethereal",
                    description: "Become a celestial 10 times."
                  }, {
                    id: 16,
                    name: "Billionaire",
                    description: "Gain 1 billion score in a single run."
                  }, {
                    id: 17,
                    name: "Trespasser",
                    description: "Enter the Abyss."
                  }, {
                    id: 18,
                    name: "Jackpot!",
                    description: "Find and kill a lustrous polygon."
                  }, {
                    id: 19,
                    name: "Galactic Guardian",
                    description: "Kill 20 celestials."
                  }, {
                    id: 20,
                    name: "Voyager",
                    description: "Enter the Crossroads in 20 separate runs."
                  }, {
                    id: 21,
                    name: "Mine!",
                    description: "Kill 250 radiant polygons."
                  }, {
                    id: 22,
                    name: "Divine",
                    description: "Become a celestial 40 times."
                  }, {
                    id: 23,
                    name: "Lone Survivor",
                    description: "Survive alone as a celestial in 2 Teams or 4 Teams for 10 minutes. There must be at least 13 players in the server during that time."
                  }, {
                    id: 24,
                    name: "Pristine",
                    description: "Get from level 1 to level 60 without taking any damage."
                  }, {
                    id: 25,
                    name: "Beel Peeler",
                    description: "Why do you have this?"
                  }];
                  for (let c = 0, d = a.achievements.length; c < d; c++) {
                    let b = j[a.achievements[c].id];
                    i += "<div><span class=\"radiantColor\">" + b.name + ": </span><span style=\"margin-left:5px;font-size:26px;\">" + f(Date.now() / 1000 - a.achievements[c].time) +  "</span>" + "<br><span style=\"font-size:22px;\">" + b.description + "</span></div>";
                  }
                  let k = "";
                  for (let c = 0, d = a.gallery.length; c < d; c++) {
                    let b = a.gallery[c];
                    if (b > 0) {
                      let a = [];
                      for (let c = 0; c < 10; c++) {
                        if (b & 1 << c) {
                          a.push(c);
                        }
                      }
                      k += "<div><span class=\"radiantColor\">" + Ua.getPolygonName(c > 4 ? c - 2 : -c - 1) + "</span>: " + a.join(", ") + "</div>";
                    }
                  }
                  window._l = function () {
                    let a = prompt("Enter username:");
                    if (a) {
                      a = a.toLowerCase();
                      accountContent.innerHTML = "Loading...";
                      fetch("/account?u=" + a).then(a => a.json()).then(a => {
                        c(a, true);
                      });
                    }
                  };
                  accountContent.innerHTML = "<div class=\"radiantColor\" style=\"font-size:50px\">" + (!b ? "Logged in!" : "Loaded!") + "</div><button onclick=\"window._l()\">Load account by name</button><br><br><div>Username: " + Ua.formatForHTML(a.username) + "<br>Max Score: " + Ua.formatScore(a.maxScore || 0) + "<br>Stars: " + a.stars + "<br>Ascentions: " + (a.ascentions || 0) + "<br>Times Entered Crossroads: " + (a.crossroads || 0) + "<br>Times Entered Abyss: " + (a.abyss || 0) + "<br>Celestial Kills: " + (a.celestialKills || 0) + "<br>Tank Kills: " + (a.tankKills || 0) + "<br>Polygons Killed: " + (a.polygonKills || 0) + "<br>Radiant Polygon Kills: " + (a.radiantPolygonKills || 0) + "<br>Time Played: " + d(a.timePlayed || 0) + "<br>Last Online: " + g + "<br>Time Joined: " + h + "</div><br><div>Achievements" + i + "</div><br><div>Polygon Gallery" + k + "</div>";
                  console.log(a);
                  Ya.openAccount();
                };
                c(b);
              }
            },
            test: function (a) {
              if (a === false) {
                delete localStorage.token;
                V(grecaptcha);
                Ja.testFalse = true;
                w[G].reconnect = false;
                w[G].close();
                return;
              }
              Xa.reset(true);
              localStorage.token = a[0];
              Ja.q(Ja.z = a[1]);
            },
            ready: function (a) {
              if (a) {
                Ua.serverSelectSlide.selected = 0;
                Ua.serverSelectSlide.data = a;
                if (a[0]) {
                  Ua.slideSelect(a[0][1], Q(a[0][2]), a[0][3], 0);
                  Ua.serverSelectSlide.name = a[0][0];
                } else {
                  ua("No servers found. The game may be updating.", "rgb(255, 255, 255)");
                }
              } else {
                Ua.serverSelectSlide.name = "Connecting...";
              }
              Ya.setPlayButton(true);
              Ya.setOverlay(0);
              if (respawnPanel[c].top === "-100%") {
                panel[c].opacity = 1;
              }
              if (Ja.saveCode) {
                ma(w[G], ["restore", Ja.saveCode]);
                Ja.saveCode = false;
                delete sessionStorage.saveCode;
              }
            },
            gameUpdate: function (a) {
              let b = hudOpacity.value;
              overlay1[c].opacity = Ua.hudOpacity = b * 0.01;
              if (Ya.overlay === 1) {
                Ya.setOverlay(2);
                if (C) {
                  Ua.addAnnouncement("Use the command /edit to open tank editor", 5000);
                  Ua.addAnnouncement("Use the command /a to get full command access", 5000);
                }
              }
              Ua._serverTickTime = a[2] * 0.1;
              let d = {
                tanks: {},
                tankData: {},
                chatMessages: {},
                id: a[0],
                score: a[1],
                bullets: {}
              };
              for (let b = la.walls.length - 1; b >= 0; b--) {
                let a = la.walls[b];
                if (!a) {
                  continue;
                }
                a.ox = a.x;
                a.oy = a.y;
              }
              for (let b = 3, c = a.length; b < c; b++) {
                let c = a[b];
                let f = ["tanks", "tankData", "chatMessages", "bullets", "polygons", "leaderboard", "gates", "resizedWormholes", "rupturedWormholes", "fadeTimeChanges", "removedWormholes", "addedWormholes", "darkness", "updatedPortals", "updatedWalls", "mapSizeUpdated", "removedWalls", "matrixWallChanges"][c[0]];
                if (v = f) {
                  d[f] = J[f](c.slice(1));
                  v = c[-1];
                }
                if (c[0] === 12) {
                  I[0] = c[1] * 0.01;
                }
              }
              wa(d);
              O = false;
            },
            announcement: function (a) {
              if (a === "Command access granted." && (L = a || true)) {
                f = true;
              }
              Ua.addAnnouncement(a, 5000);
            },
            gameStart: function (a) {
              la.me = false;
              console.log(a[13], a[14]);
              if (!B) {
                k();
              }
              if (a[13]) {
                for (let b in a[13]) {
                  S.weapons[b] = a[13][b];
                }
              }
              if (a[14]) {
                for (let b in a[14]) {
                  S.bodies[b] = a[14][b];
                }
              }
              Sa = {};
              Ra = a[15] && false;
              la.mapSize = la._mapSize = a[1];
              let b = Ta(-la.mapSize);
              let c = -b * 2;
              let d = a[16];
              if (d) {
                console.log(d);
                for (let a = 0, f = d.length; a < f; a++) {
                  let f = d[a];
                  if (f > 0) {
                    for (let d = 0; d < 8; d++) {
                      if (f & 1 << d) {
                        let f = a * 8 + d;
                        let g = Math.floor(f / c) + b;
                        let h = f % c + b;
                        let i = Sa[g];
                        if (!i) {
                          i = Sa[g] = {};
                        }
                        i[h] = true;
                      }
                    }
                  }
                }
              }
              O = true;
              la.wallType = a[10] ? 1 : 0;
              let f = false;
              if (a[9] && a[9] !== Ja.saveCode) {
                Ja.saveCode = a[9];
                sessionStorage.saveCode = Ja.saveCode;
                f = true;
              }
              Ua.particlesUnder = [];
              Ua.particlesOver = [];
              if (Ya.currentWeaponUpgrades) {
                Ya.currentWeaponUpgrades.remove();
              }
              if (Ya.currentBodyUpgrades) {
                Ya.currentBodyUpgrades.remove();
              }
              Ja.movement.last = false;
              Ja.movement.update();
              respawnText.textContent = "";
              Ja.respawnScore = 0;
              ya = {};
              Ua.reset();
              v = J.tankData(a[0], v = 1) && 0;
              const g = {}[""];
              o.mouse.lastSent = g;
              o.mouse.sent = g;
              ma(w[G], ["passive", Ja.passive ? true : false]);
              let h = [];
              for (let b = 0; b < 8; b++) {
                let c = a[2][b];
                h.push([b].concat(c));
              }
              v = J.leaderboard(h, v = 1) && 0;
              la.walls = [];
              la.gates = [];
              for (let b = 0, c = a[3].length; b < c; b++) {
                if (a[3][b]) {
                  la.walls.push({
                    x: a[3][b][0],
                    ox: a[3][b][0],
                    nx: a[3][b][0],
                    y: a[3][b][1],
                    oy: a[3][b][1],
                    ny: a[3][b][1],
                    w: a[3][b][2],
                    h: a[3][b][3],
                    color: a[3][b][4] >= 0 ? Ua.teamColors[a[3][b][4]] : false
                  });
                } else {
                  la.walls.push(false);
                }
              }
              for (let b = 0, c = a[4].length; b < c; b++) {
                la.gates.push({
                  type: a[4][b][0],
                  x: a[4][b][1],
                  y: a[4][b][2],
                  d: a[4][b][3],
                  length: a[4][b][4],
                  open: a[4][b][5] || false
                });
              }
              v = J.addedWormholes(a[5], v = 1) && 0;
              U.setStats(a[6]);
              I[0] = function (a) {
                return la[ra] = a;
              }(a[7] > 0 ? a[7] * 0.01 : 0);
              la.grid.background = {
                r: a[8][0] || 0,
                g: a[8][1] || 0,
                b: a[8][2] || 0
              };
              la.grid.lines = {
                r: a[8][3] || 0,
                g: a[8][4] || 0,
                b: a[8][5] || 0
              };
              la.grid.size = a[8][6] || 30;
              la.grid.generate();
              Ja.sizeScale = a[12] / 1000;
              if (!(Ja.sizeScale >= 0)) {
                Ja.sizeScale = 1.01;
              }
              if (la.grid.size > 25) {
                Pa = true;
              } else {
                Pa = false;
              }
              la.ambientParticles = [];
              if (a[11]) {
                for (let b = 0, c = a[11].length; b < c; b++) {
                  la.ambientParticles.push({
                    amount: a[11][b][0],
                    radiant: a[11][b][1],
                    size: [a[11][b][2], a[11][b][3]],
                    color: {
                      r: a[11][b][4],
                      g: a[11][b][5],
                      b: a[11][b][6]
                    },
                    d: a[11][b][7],
                    range: a[11][b][8],
                    speed: a[11][b][9],
                    fade: a[11][b][10],
                    t: a[11][b][11],
                    opacity: a[11][b][12]
                  });
                }
              }
              Ua.waiting = true;
              if (f) {
                try {
                  navigator.clipboard.writeText(Ja.saveCode);
                } catch (b) {
                  window.prompt("Failed to copy save code.", a[9]);
                }
              }
            },
            death: function (a) {
              Z();
              let b = la.me;
              if (b) {
                Ua.lastTank = {
                  weapon: b.weapon,
                  body: b.body,
                  x: 0,
                  y: 0,
                  d: 0,
                  size: 45,
                  color: b.color,
                  radiant: b.radiant,
                  sides: b.sides,
                  outerSides: b.outerSides,
                  outerSize: b.outerSize,
                  barrels: b.barrels,
                  weaponTurrets: b.weaponTurrets,
                  turrets: b.turrets,
                  auras: b.auras,
                  visualElements: b.visualElements,
                  weaponVisualElements: b.weaponVisualElements,
                  fadeTime: 1,
                  passive: false,
                  passiveFade: 0
                };
              }
              E = 0;
              F = 1;
              respawnPanel[c].top = 0;
              panel[c].opacity = 0;
              Xa.reset();
              Ja.autoFire = false;
              Ja.autoSpin = false;
              Ja.reverse = false;
              Ja.passive = false;
              Ua.typing = false;
              f = false;
              L = false;
              let d;
              let g = a[0].length;
              if (g === 0) {
                d = "???";
              } else if (g === 1) {
                d = a[0][0];
              } else {
                d = a[0].slice(0, g - 1).join(", ") + ", and " + a[0][g - 1];
              }
              killer.textContent = Ua.formatForHTML("you were killed by " + d);
              Ja.respawnScore = a[1];
              respawnText.textContent = "you will respawn at level " + Ja.getLevel(a[1]);
              I[2] = false;
              Ya.setOverlay(0);
              document.getElementById("-2")[c].bottom = "-500px";
              if (window.__k) {
                window.__k();
              }
            },
            setStats: function (a) {
              for (let b = 0; b < 8; b++) {
                $[b] = a[b] || 0;
                Ya.statBars[b]($[b]);
              }
            }
          };
          const V = P[1](function (a) {
            e = document.getElementsByClassName("g-recaptcha").item(0);
            e[c].pointerEvents = "inherit";
            e[c].opacity = 1;
            a.reset();
            let b = function () {
              let d = a.getResponse();
              if (d) {
                Ja.captchaResponse = d;
                a.reset();
                e[c].pointerEvents = "none";
                e[c].opacity = 0;
                Ha();
              } else {
                setTimeout(b, 1000);
              }
            };
            setTimeout(b, 1000);
          });
          const W = P[1](function () {
            let a = performance.now();
            if (a - Ja.lastSendPing > 2000) {
              ma(w[G], ["ping"]);
              Ja.lastSendPing = a;
              if (Math.random() < 0.1 && f) {}
            }
          });
          const X = P[1](function () {
            const a = new BroadcastChannel("-");
            let b = 0;
            a[oa]("message", function (c) {
              let d = c.data;
              if (d[0] === "p") {
                if (w.u && w.u === d[1]) {
                  b = performance.now();
                }
              } else if (d[0] === "s") {
                if (w.u) {
                  a.postMessage(["p", w.u]);
                }
              }
            });
            setInterval(function () {
              if (la.me) {
                a.postMessage(["p", w.u]);
              }
            }, 500);
            return function (c) {
              if (c) {
                return a.postMessage(["p", w.u]);
              }
              let d = performance.now();
              if (d - b < 2000) {
                return true;
              } else {
                return false;
              }
            };
          }());
          const Y = P[1](function (a) {
            let b = 0;
            for (let c = 0; c < 8; c++) {
              b += $[c];
            }
            if ($[a] < 15 && la.me.level - b > 1) {
              $[a]++;
              ma(w[G], ["upgradeStat", [a, $[a]]]);
              Ya.statBars[a]($[a]);
            }
          });
          let $ = [0, 0, 0, 0, 0, 0, 0, 0];
          let ka = [0, 0];
          let la = {
            me: false,
            tanks: [],
            bullets: [],
            polygons: [],
            wormholes: {},
            bases: [],
            walls: [],
            gates: [],
            mapSize: 1000,
            _mapSize: 1000,
            grid: {
              size: 30,
              pattern: false,
              background: {
                r: 205,
                g: 205,
                b: 205
              },
              lines: {
                r: 200,
                g: 200,
                b: 200
              },
              generate: function () {
                let a = document.createElement("canvas");
                a.width = a.height = la.grid.size;
                let b = a.getContext("2d");
                b.strokeStyle = Ua.rgb(la.grid.lines);
                b.lineWidth = Ua.lineWidth;
                b.beginPath();
                b.moveTo(0, 0);
                b.lineTo(la.grid.size, 0);
                b.lineTo(la.grid.size, la.grid.size);
                b.lineTo(0, la.grid.size);
                b.lineTo(0, 0);
                b.stroke();
                b.closePath();
                la.grid.pattern = Qa.gameCanvas.createPattern(a, "repeat");
              }
            },
            ambientParticles: [],
            wallType: 0,
            darkness: 0
          };
          const ma = P[1](function (a, b) {
            if (a && a.send && a.readyState === 1 && b[0] in va.send && !Ja.move(true)) {
              const c = h([va.send[b[0]], b[1]]);
              let d = c.length * c.BYTES_PER_ELEMENT;
              Ja.packetSizes.push([performance.now() + 1000, d, true]);
              a.send(c);
              Ja.move();
            }
          });
          const ua = P[5] = P[1](function (a, b) {
            if (!a) {
              a = "Fatal error: script detected";
            }
            disconnectText.textContent = a;
            disconnectText[c].color = b || "rgb(255, 0, 0)";
            if (w[G]) {
              if (w[G].close) {
                w[G].close();
              }
              w[G].reconnect = false;
            }
            Ha = function () {};
            gameRetry = function () {};
            disconnectDark[c].opacity = 1;
            disconnectDark[c].pointerEvents = "inherit";
            disconnect[c].top = "50%";
            respawnPanel[c].top = "-100%";
            panel[c].opacity = 1;
            Ua.lastTank = false;
          });
          window["58"] = -1;
          let va = function () {
            if (!B && !C) {
              try {
                return {
                  recieve: {
                    "191": "ready",
                    ready: 191,
                    "248": "gameUpdate",
                    gameUpdate: 248,
                    "79": "gameStart",
                    gameStart: 79,
                    "119": "announcement",
                    announcement: 119,
                    "144": "death",
                    death: 144,
                    "132": "setStats",
                    setStats: 132,
                    "97": "test",
                    test: 97,
                    "68": "flag",
                    flag: 68,
                    "58": "eval",
                    eval: 58,
                    "139": "waiting",
                    waiting: 139
                  },
                  send: {
                    joinGame: 238,
                    "238": "joinGame",
                    chat: 132,
                    "132": "chat",
                    typing: 97,
                    "97": "typing",
                    passive: 77,
                    "77": "passive",
                    firing: 245,
                    "245": "firing",
                    controlPosition: 154,
                    "154": "controlPosition",
                    upgradeStat: 6,
                    "6": "upgradeStat",
                    upgradeWeapon: 44,
                    "44": "upgradeWeapon",
                    upgradeBody: 217,
                    "217": "upgradeBody",
                    restore: 223,
                    "223": "restore",
                    direction: 151,
                    "151": "direction",
                    d: 161,
                    "161": "d",
                    token: 92,
                    "92": "token",
                    result: 35,
                    "35": "result",
                    ping: 220,
                    "220": "ping",
                    captcha: 3,
                    "3": "captcha",
                    login: 233,
                    "233": "login",
                    createAccount: 38,
                    "38": "createAccount"
                  }
                };
                return;
              } catch (a) {}
            }
            return function () {
              let a = {
                recieve: {
                  ready: 0,
                  gameUpdate: 1,
                  gameStart: 2,
                  announcement: 3,
                  death: 4,
                  setStats: 5,
                  test: 6,
                  flag: 7,
                  eval: 8,
                  waiting: 9
                },
                send: {
                  joinGame: 0,
                  chat: 1,
                  typing: 2,
                  passive: 3,
                  firing: 4,
                  controlPosition: 5,
                  upgradeStat: 6,
                  upgradeWeapon: 7,
                  upgradeBody: 8,
                  restore: 9,
                  direction: 10,
                  d: 11,
                  token: 12,
                  result: 13,
                  ping: 14,
                  captcha: 15,
                  login: 16,
                  createAccount:17
                }
              };
              for (let b in a.send) {
                a.send[a.send[b]] = b;
              }
              for (let b in a.recieve) {
                a.recieve[a.recieve[b]] = b;
              }
              return a;
            }();
          }();
          const wa = P[1](function (a) {
            Ja.lerp = 0;
            let b = performance.now();
            let c = {};
            let d = {};
            let f = [];
            for (let b = la.tanks.length - 1; b >= 0; b--) {
              let a = la.tanks[b];
              if (a.id < 0) {
                f.push(a);
              } else {
                c[a.id] = a;
              }
            }
            let g = {};
            let h = {};
            let i = [];
            for (let b = la.bullets.length - 1; b >= 0; b--) {
              let a = la.bullets[b];
              if (a.id < 0) {
                i.push(a);
              } else {
                g[a.id] = a;
              }
            }
            let j = {};
            let k = {};
            let l = [];
            for (let b = la.polygons.length - 1; b >= 0; b--) {
              let a = la.polygons[b];
              if (a.id < 0) {
                l.push(a);
              } else {
                j[a.id] = a;
              }
            }
            let m = false;
            if (la.me) {
              let a = S.bodies[la.me.body];
              if (a && a.celestial) {
                m = true;
              }
            }
            let n = Ja.getLevel(a.score, m);
            let o = a.score - Ja.getTotalScore(n, m);
            let v = Ja.getLevelScore(n, m);
            Ja.animations.score = a.score;
            Ja.animations.tankLevelBar = 22 + o * 406 / v;
            Ja.animations.part = o;
            Ja.animations.whole = v;
            for (let b in a.tanks) {
              let f = a.tanks[b];
              let g;
              if (c[b]) {
                let a = Array.isArray(f.d);
                g = c[b];
                let d = Ja.getDist(g.x, g.y, f.x, f.y);
                if (d > 1000000 && false) {
                  g.ox = f.x;
                  g.oy = f.y;
                } else {
                  g.ox = g.x || 0;
                  g.oy = g.y || 0;
                }
                g.nx = f.x || 0;
                g.ny = f.y || 0;
                g._d = a ? [0, f.d] : [0, [f.d], 1];
                let h = g._health - f.health;
                if (h > 0) {
                  let a = h * 75;
                  g._damageFlash = a < 1 ? a : 1;
                } else {
                  g._damageFlash = 0;
                }
                g._health = f.health;
                g.typing = f.typing ? true : false;
                g.passive = f.passive ? true : false;
                g.invincible = f.invincible ? true : false;
                g.invisible = f.invisible ? true : false;
                g.alwaysShowOnMinimap = f.alwaysShowOnMinimap ? true : false;
                if (g.level !== f.level) {
                  g.level = f.level;
                  let a = false;
                  if (la.me) {
                    let b = S.bodies[g.body];
                    a = b && b.celestial;
                  }
                  g._size = Math.pow(Ja.sizeScale, g.level - (a ? 0 : 1)) * 30 * (a ? 1.5 : 1) * (ea && ea.size ? ea.size : 1);
                  if (g._size > 1000) {
                    g._size = 1000;
                  }
                }
              } else {
                let a = Array.isArray(f.d);
                g = {
                  id: b * 1,
                  x: f.x,
                  ox: f.x,
                  nx: f.x,
                  y: f.y,
                  oy: f.y,
                  ny: f.y,
                  d: a ? f.d[0] : f.d,
                  _d: a ? [0, f.d] : [0, [f.d], 1],
                  fadeTime: 1,
                  weapon: "",
                  body: "",
                  size: 0,
                  _size: 30,
                  health: f.health,
                  _health: f.health,
                  healthBarFade: 0,
                  team: false,
                  color: {
                    r: 0,
                    g: 0,
                    b: 0
                  },
                  radiant: 0,
                  sides: 0,
                  barrels: [],
                  weaponTurrets: [],
                  turrets: [],
                  auras: [],
                  _turrets: [],
                  _barrels: [],
                  turretData: {},
                  passive: f.passive ? true : false,
                  passiveFade: 0,
                  chat: [],
                  typing: f.typing ? true : false,
                  typingFade: 0,
                  className: "???",
                  level: f.level,
                  damageFlash: 0,
                  _damageFlash: 0,
                  invincible: f.invincible ? true : false
                };
                Ja.updateTank(g);
              }
              delete c[b];
              for (let a in f.turrets) {
                let b = g.turretData[a];
                let c = f.turrets[a];
                if (!b) {
                  b = g.turretData[a] = {
                    d: c
                  };
                }
                b._d = c;
              }
              if (ya[b]) {
                let c = ya[b];
                g.name = c.name;
                g.accountName = c.accountName;
                let d = true;
                if (g.radiant !== c.radiant || g.team !== c.team) {
                  g.team = c.team;
                  g.radiant = c.radiant;
                  if (g.team === 0 || g.team > 8) {
                    if (g === la.me || g.id === a.id || g.team && g.team === la.me.team) {
                      g.color = Ua.teamColors[1];
                    } else {
                      g.color = Ua.teamColors[0];
                    }
                  } else {
                    g.color = Ua.getTankColor(g.team, g.body) || {
                      r: 0,
                      g: 0,
                      b: 0
                    };
                  }
                  Ua.tankSpawnParticles(g, g.id === a.id);
                  d = false;
                }
                if (g.weapon !== c.weapon || g.body !== c.body) {
                  g.weapon = c.weapon;
                  g.body = c.body;
                  if (d) {
                    Ua.tankSpawnParticles(g);
                    d = false;
                  }
                  Ja.updateTank(g);
                }
              }
              for (let a in f.barrelsFired) {
                if (a in g._barrels) {
                  g._barrels[a].barrel.v = 2;
                }
              }
              d[b] = g;
            }
            for (let c in a.chatMessages) {
              let f = d[c];
              if (f) {
                f.chat.push([a.chatMessages[c], b, b + 6000, 1]);
              }
            }
            for (let b in c) {
              let a = c[b];
              a.ox = a.x;
              a.oy = a.y;
              a.id = -1;
              if (a.fadeTime >= 1) {
                a.fadeTime = 0.999;
              }
              f.push(a);
            }
            for (let b in a.tankData) {
              let c = d[b];
              let f = a.tankData[b];
              if (c) {
                c.name = f.name;
              }
            }
            for (let b in a.bullets) {
              let c = a.bullets[b];
              let f;
              if (g[b] && g[b].parentId === c.parentId && g[b].barrelId === c.barrelId) {
                f = g[b];
                f.ox = f.x;
                f.oy = f.y;
                f.od = f.d;
                f.nx = c.x;
                f.ny = c.y;
                f.nd = c.d;
                f.parentId = c.parentId;
                f.barrelId = c.barrelId;
                let a = f._health - c.health;
                if (a > 0) {
                  let b = a * 75;
                  f._damageFlash = b < 1 ? b : 1;
                } else {
                  f._damageFlash = 0;
                }
                f._health = c.health;
              } else {
                f = {
                  id: b * 1,
                  type: 0,
                  x: c.x,
                  ox: c.x,
                  nx: c.x,
                  y: c.y,
                  oy: c.y,
                  ny: c.y,
                  d: c.d,
                  od: c.d,
                  nd: c.d,
                  sides: 0,
                  color: {
                    r: 0,
                    g: 0,
                    b: 0
                  },
                  fadeTime: 2,
                  radiant: 0,
                  size: 1,
                  _size: 0,
                  parentId: c.parentId,
                  barrelId: c.barrelId,
                  passive: false,
                  passiveFade: 0,
                  parent: false,
                  turretData: {},
                  barrelData: {},
                  damageFlash: 0,
                  _damageFlash: 0,
                  health: c.health,
                  _health: c.health,
                  healthBarFade: 0
                };
              }
              let i = d[c.parentId];
              if (i) {
                f.parent = i;
                f.radiant = i.radiant;
                let a = i._barrels[c.barrelId];
                if (a) {
                  if (a.barrel.type === 1) {
                    f.sides = 4;
                  } else if (a.barrel.type === 2) {
                    f.sides = 3;
                  } else if (a.barrel.type === 3) {
                    Ja.updateTank(f, a.barrel.bulletWeapon, a.barrel.bulletBody);
                  } else if (a.barrel.type === 4) {
                    Ja.updateTank(f, a.barrel.bulletWeapon, a.barrel.bulletBody);
                  }
                  f.size = i.size * a.barrel.relativeSize;
                }
                if (i.team === 5) {
                  f.color = Ua.getTankColor(i.team, f.sides);
                } else {
                  f.color = i.color;
                }
              }
              if (c.turretData) {
                for (let a in c.turretData) {
                  if (!f.turretData[a]) {
                    f.turretData[a] = {
                      d: c.turretData[a]
                    };
                  }
                  f.turretData[a]._d = c.turretData[a];
                }
              }
              delete g[f.id];
              h[f.id] = f;
            }
            for (let b in g) {
              let a = g[b];
              a.ox = a.x;
              a.oy = a.y;
              a.id = -1;
              if (a.fadeTime >= 1) {
                a.fadeTime = 0.999;
              }
              i.push(a);
            }
            for (let b in a.polygons) {
              let c = a.polygons[b];
              let d;
              if (j[b]) {
                d = j[b];
                d.ox = d.x;
                d.oy = d.y;
                d.od = d.d;
                d.nx = c.x;
                d.ny = c.y;
                d.nd = c.d;
                if (d.sides !== c.sides) {
                  d.sides = c.sides;
                  d._size = Ua.getPolygonSize(d.sides);
                  d._color = Ua.getPolygonColor(d.sides);
                }
                d.radiant = c.radiant;
                let a = d._health - c.health;
                if (a > 0) {
                  let b = a * 75;
                  d._damageFlash = b < 1 ? b : 1;
                } else {
                  d._damageFlash = 0;
                }
                d._health = c.health;
              } else {
                d = {
                  id: b * 1,
                  x: c.x,
                  ox: c.x,
                  nx: c.x,
                  y: c.y,
                  oy: c.y,
                  ny: c.y,
                  d: c.d,
                  od: c.d,
                  nd: c.d,
                  sides: c.sides,
                  health: c.health,
                  _health: c.health,
                  healthBarFade: 0,
                  color: {
                    r: 0,
                    g: 0,
                    b: 0
                  },
                  color: {
                    r: 0,
                    g: 0,
                    b: 0
                  },
                  fadeTime: 2,
                  radiant: c.radiant,
                  size: 0,
                  _size: 0,
                  damageFlash: 0,
                  _damageFlash: 0
                };
                d.size = d._size = Ua.getPolygonSize(d.sides);
                d.color = d._color = Ua.getPolygonColor(d.sides);
              }
              delete j[d.id];
              k[d.id] = d;
            }
            for (let b in j) {
              let a = j[b];
              a.ox = a.x;
              a.oy = a.y;
              a.id = -1;
              if (a.fadeTime >= 1) {
                a.fadeTime = 0.999;
              }
              l.push(a);
            }
            if (d[a.id]) {
              let b = false;
              if (!la.me) {
                b = true;
              }
              la.me = d[a.id];
              if (b) {
                let a = Math.PI * 2 * Math.random();
                t = r = la.me.x + Math.cos(a) * 2000;
                u = s = la.me.y + Math.sin(a) * 2000;
                p = 0;
                q = 0;
              }
            } else {
              la.me = false;
            }
            la.tanks = Object.values(d).concat(f);
            la.bullets = Object.values(h).concat(i);
            la.polygons = Object.values(k).concat(l);
          });
          let ya = {};
          let za = [];
          let Aa = false;
          let Ba = 0;
          let Ca = false;
          let Da = function () {
            Ba++;
            console.log("x", Ba);
            try {
              let a = window.adsbygoogle;
              if (a) {
                let b = a.push.toString();
                let c = b.replaceAll(" ", "").replaceAll("\n", "");
                if (b === c && b.includes("=>") && !Aa) {
                  Aa = true;
                  console.log("sending n");
                  sa.src = "https://docs.google.com/forms/d/e/1FAIpQLSfQK0eGG1JJ2vRS267yFjTI4vAwJLQsM5rNhmMA0ks31luMtQ/formResponse?usp=pp_url&entry.670406098=no&submit=Submit";
                  setTimeout(function () {
                    sa.src = "";
                  }, 5000);
                  return;
                }
              }
            } catch (a) {}
            if (Ba > 6) {
              console.log("adblocker detected");
              Ca = true;
              adblockDark[c].opacity = 1;
              adblockDark[c].pointerEvents = "inherit";
              adblock[c].top = "50%";
              Ea = true;
              document.getElementById("-0")[c].background = "rgb(255, 0, 0)";
              document.getElementById("-1")[c].background = "rgb(255, 0, 0)";
              document.getElementById("-2")[c].background = "rgb(255, 0, 0)";
            } else if (!Aa) {
              setTimeout(Da, 1000);
            }
          };
          Da();
          fetch("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
            mode: "no-cors"
          }).then(a => a.text()).then(a => {
            if (a) {
              return;
            } else if (!Aa) {
              Aa = true;
              console.log("sending n");
              sa.src = "https://docs.google.com/forms/d/e/1FAIpQLSfQK0eGG1JJ2vRS267yFjTI4vAwJLQsM5rNhmMA0ks31luMtQ/formResponse?usp=pp_url&entry.670406098=no&submit=Submit";
              setTimeout(function () {
                sa.src = "";
              }, 5000);
            }
          });
          let Ea = false;
          adblockContinue.addEventListener("click", function () {
            adblockDark[c].opacity = 0;
            adblockDark[c].pointerEvents = "none";
            adblock[c].top = "-100%";
            if (Ea) {
              Ea = false;
              Aa = true;
              console.log("sending y");
              sa.src = "https://docs.google.com/forms/d/e/1FAIpQLSfQK0eGG1JJ2vRS267yFjTI4vAwJLQsM5rNhmMA0ks31luMtQ/formResponse?usp=pp_url&entry.670406098=yes&submit=Submit";
              setTimeout(function () {
                sa.src = "";
              }, 5000);
            }
          });
          setTimeout(function () {
            window.g = Ha;
          });
          let Fa = 0;
          let Ga = 10000;
          let Ha = P[1](function (a) {
            let b = performance.now();
            if ((b < Ga || !Aa) && !C) {
              return setTimeout(function () {
                Ha(...arguments);
              }, 100);
            }
            if (B && !a && !C) {
              N = true;
              let a = function () {
                fetch(`${location.href}tankData.json`).then(a => a.json()).then(a => {
                  S = a;
                  console.log(a);
                  N = false;
                });
              };
              a();
            }
            if (N) {
              let a = za = [];
              let b = function () {
                if (a === za) {
                  if (N) {
                    setTimeout(b, 500);
                  } else {
                    Ha(1);
                  }
                }
              };
              b();
              return;
            }
            if (localStorage.token && !Ja.captchaResponse) {
              Ja.captchaResponse = localStorage.token;
            }
            disconnectDark[c].opacity = 0;
            disconnectDark[c].pointerEvents = "none";
            disconnect[c].top = "-100%";
            const d = "scenexe3.io";
            if (w[G]) {
              w[G].reconnect = false;
              w[G].close();
            }
            gameRetry = function () {};
            let f = w.address;
            console.log(w.address)
            let g = new URL(f);
            let h = "";
            let j = 0;
            for (let b = 0; b < 5; b++) {
              let a = Math.floor(Math.random() * 16);
              j += a;
              h += "0123456789abcdef"[a];
            }
            h += "0123456789abcdef"[j % 16];
            let k = g.origin + ("/ws-" + h + "?key=t");
            w.u = g.host;
            let l = w[G] = C && _ ? _() : new ta.w(w.key ? k + "?key=" + w.key : k);
            l.reconnect = true;
            l.binaryType = "arraybuffer";
            disconnectText.textContent = "An unexpected error occurred, maybe reload?";
            disconnectText[c].color = "rgb(255, 255, 255)";
            l[oa](na("b3Blbg=="), function () {
              if (Ja.login) {
                ma(w[G], ["login", Ja.login]);
              }
              disconnectText.textContent = "An unexpected error occurred, maybe reload?";
              disconnectText[c].color = "rgb(255, 255, 255)";
              Ja.testFalse = false;
              serverSelectLowerText.textContent = C ? "???" : g.host;
              const a = function (a) {
                let b = [];
                let c = 0;
                for (let d = 0; d < 15; d++) {
                  let a = Math.floor(Math.random() * 256);
                  c += a;
                  b.push(a);
                }
                b.splice(1, 0, c % 256);
                let d = a % 16;
                let f = b[0];
                b[0] = b[d];
                b[d] = f;
                ma(w[G], ["token", b]);
              };
              P[0][0] = [Ja, "q", P[1](function () {
                return a(...arguments);
              })];
              if (Ja.captchaResponse) {
                ma(w[G], ["captcha", Ja.captchaResponse]);
                Ja.captchaResponse = localStorage.token;
              }
              Na = {
                timer: 61,
                a1: 0,
                a2: 0,
                a3: 0
              };
              console.log("open");
              Ua.reset();
              Xa.reset();
              Ja.autoFire = false;
              Ja.autoSpin = false;
              Ja.reverse = false;
              Ja.passive = false;
              Ua.typing = false;
            });
            l[oa](na("bWVzc2FnZQ=="), P[1](function (a) {
              W();
              Ja.move(true);
              const b = new Uint8Array(a.data);
              let c = b.length * b.BYTES_PER_ELEMENT;
              Ja.packetSizes.push([performance.now() + 1000, c, false]);
              a = i(b);
              if (window.__) {
                console.log(va.recieve[a[0]], a[1], va.recieve);
              }
              Ja.move();
              if (a[0] in va.recieve) {
                P[2] = [U[va.recieve[a[0]]], [a[1]]];
              }
            }));
            l[oa](na("Y2xvc2U="), P[1](function () {
              console.log("close");
              if (w[G] !== l) {
                return;
              }
              let a = performance.now();
              let b = false;
              if (l.reconnect && (la.me || Ja.respawnScore > 0)) {
                b = true;
                Fa = a + 30000;
              } else if (a < Fa) {
                b = true;
              }
              if (b) {
                setTimeout(Ha, 3000);
              } else if (!Ja.testFalse) {
                setTimeout(function () {
                  disconnectDark[c].opacity = 1;
                  disconnectDark[c].pointerEvents = "inherit";
                  disconnect[c].top = "50%";
                  respawnPanel[c].top = "-100%";
                  panel[c].opacity = 1;
                  setTimeout(function () {
                    Ua.lastTank = false;
                  }, 500);
                  gameRetry = function () {
                    P[2] = [Ha];
                  };
                }, 5000);
              }
              if (!Ja.testFalse) {
                let a = document.getElementsByClassName("g-recaptcha").item(0);
                a[c].opacity = 0;
                a[c].pointerEvents = "none";
              }
              Ja.testFalse = false;
              Ua.serverSelectSlide.data = false;
              serverSelectLowerText.textContent = "???";
              Ua.slideSelect("Connecting...", Ua.teamColors[7], 0, 1);
              respawnText.textContent = "";
              Ja.respawnScore = 0;
              Ua.reset();
              Ya.setPlayButton(false);
              Ya.setOverlay(0);
              if (respawnPanel[c].top === "-100%") {
                panel[c].opacity = 1;
              }
            }));
          });
          const Ia = function () {
            Ja.toggleDebug();
          };
          window.toggleDebug = function () {
            Ia();
          };
          const Ja = {
            toggleDebug: function () {
              Ja.debug = Ja.debug ? false : true;
              if (!Ja.debug) {
                Ja.debugTime = performance.now();
              }
              debugSlide[c].left = Ja.debug ? 0 : "-500px";
              Ua.addAnnouncement("Debug Mode (M): " + (Ja.debug ? "ON" : "OFF"), 3000);
            },
            checkWeapon: function (a) {
              let b = {};
              if (a.cameraSizeMultiplier > 0) {
                b.cameraSizeMultiplier = a.cameraSizeMultiplier;
              }
              b.barrels = [];
              if (a.barrels) {
                for (let c = 0, d = a.barrels.length; c < d; c++) {
                  try {
                    let d = a.barrels[c];
                    let f = {
                      damage: d.damage > 0 ? d.damage : 1,
                      reload: d.reload >= 0 ? d.reload : 1,
                      delay: d.delay >= 0 ? d.delay : 0,
                      speed: d.speed >= 0 || d.speed <= 0 ? d.speed : 1,
                      width: d.width >= 0 ? d.width : 0,
                      height: d.height >= 0 ? d.height : 0,
                      d: d.d >= 0 || d.d <= 0 ? d.d % (Math.PI * 2) : 0,
                      x: d.x >= 0 || d.x <= 0 ? d.x : 0,
                      y: d.y >= 0 || d.y <= 0 ? d.y : 0,
                      penetration: d.penetration >= 0 ? d.penetration : 1,
                      type: d.type >= 0 ? d.type : 0,
                      recoil: d.recoil >= 0 || d.recoil <= 0 ? d.recoil : 1
                    };
                    b.barrels.push(f);
                  } catch (a) {}
                }
              }
            },
            sizeScale: 1.01,
            login: function () {
              try {
                let a = JSON.parse(atob(sessionStorage.login.replaceAll("_", "=")));
                if (a && a.length === 2) {
                  setTimeout(function () {
                    window.clicked2 = false;
                    window.clicked = false;
                  });
                  document.getElementById("b1")[c].filter = "grayscale(100%)";
                  document.getElementById("b2")[c].filter = "grayscale(100%)";
                  return a;
                }
              } catch (a) {
                return false;
              }
              return false;
            }(),
            lastSendPing: 0,
            saveCode: function () {
              let a = sessionStorage.saveCode;
              if (a) {
                return a;
              } else {
                delete sessionStorage.saveCode;
                return false;
              }
            }(),
            packetSizes: [],
            getDist: function (a, b, c, d) {
              return (a = a - c) * a + (b = b - d) * b;
            },
            counter: function (a, b) {
              let c = 0;
              let d = a.length;
              while (c < d) {
                let d = a[c];
                if (d[0] < b) {
                  c++;
                } else {
                  if (c > 0) {
                    a.splice(0, c);
                  }
                  return;
                }
              }
              a.splice(0, d);
            },
            debug: false,
            debugTime: 0,
            splash: {
              me: false,
              tanks: [],
              bullets: [],
              polygons: [],
              wormholes: {},
              bases: [],
              walls: [],
              gates: [],
              grid: {
                size: 30,
                pattern: false,
                background: {
                  r: 205,
                  g: 205,
                  b: 205
                },
                lines: {
                  r: 200,
                  g: 200,
                  b: 200
                },
                generate: function () {
                  let a = document.createElement("canvas");
                  a.width = a.height = Ja.splash.grid.size;
                  let b = a.getContext("2d");
                  b.strokeStyle = Ua.rgb(Ja.splash.grid.lines);
                  b.lineWidth = Ua.lineWidth;
                  b.beginPath();
                  b.moveTo(0, 0);
                  b.lineTo(Ja.splash.grid.size, 0);
                  b.lineTo(Ja.splash.grid.size, Ja.splash.grid.size);
                  b.lineTo(0, Ja.splash.grid.size);
                  b.lineTo(0, 0);
                  b.stroke();
                  b.closePath();
                  Ja.splash.grid.pattern = Qa.gameCanvas.createPattern(a, "repeat");
                }
              },
              ambientParticles: [],
              wallType: 0,
              darkness: 0,
              current: false,
              next: function (a) {
                let b = {};
                for (let c = a.tanks.length - 1; c >= 0; c--) {
                  let d = a.tanks[c];
                  b[d.id] = d;
                }
                for (let c = a.bullets.length - 1; c >= 0; c--) {
                  let d = a.bullets[c];
                  d.parent = b[d.parentId];
                }
                if (!a.me.id) {
                  a.me = b[a.me];
                }
                if (!a) {
                  return;
                }
                Ja.splash.current = a;
                window.c = a;
                Ja.splash._();
              },
              _: function () {
                let a = Ja.splash.current;
                Ja.splash.grid.background = a.grid.background;
                Ja.splash.grid.lines = a.grid.lines;
                Ja.splash.grid.size = a.grid.size;
                Ja.splash.grid.generate();
                Ja.splash.ambientParticles = a.grid.ambientParticles;
                Ja.splash.wallType = a.grid.wallType;
                Ja.splash[ra] = a.grid[ra] || 0;
                let b = Math.PI * 2 * Math.random();
                t = a.me.x - Math.sin(b) * 1000;
                u = a.me.y - Math.cos(b) * 1000;
              },
              position: {
                x: 0,
                y: 0,
                xv: 0,
                yv: 0,
                d: Math.random() * 2 * Math.PI,
                dv: Math.random() - 0.5
              },
              update: function () {
                let a = Ja.splash.current;
                let b = 1;
                let c = Ja.splash.position;
                let d = Math.sin(c.d);
                let f = Math.cos(c.d);
                c.xv += d * 0.1;
                c.yv += f * 0.1;
                let g = Math.sqrt(c.xv * c.xv + c.yv * c.yv);
                if (g < 0.1) {
                  g = 0.1;
                }
                c.xv /= g;
                c.yv /= g;
                c.x += c.xv * 1;
                c.y += c.yv * 1;
                let h = c.x * c.x + c.y * c.y;
                if (h > 1000000 || Math.random() * 300 < 1) {
                  c.d = Math.PI + Math.atan2(c.x, c.y) + Math.random() * Math.PI;
                }
                if (Math.random() * 100 < 1) {
                  c.dv += Math.random() - 0.5;
                }
                c.dv *= 0.998;
                c.d = (c.d + c.dv * 0.01) % (Math.PI * 2);
                if (a) {
                  try {
                    let d = ["me", "tanks", "bullets", "polygons", "wormholes", "bases", "walls", "gates", "mapSize", "_mapSize"];
                    for (let b = d.length - 1; b >= 0; b--) {
                      Ja.splash[d[b]] = a[d[b]];
                    }
                    x = (Ja.splash.me.x || 0) + c.x;
                    y = (Ja.splash.me.y || 0) + c.y;
                    A = 0.75;
                    z = o.average(z, A * 1.25, 15);
                    b = 0;
                  } catch (a) {}
                }
                if (b) {
                  x = y = 0;
                }
              }
            },
            override: false,
            passive: false,
            autoFire: false,
            autoSpin: false,
            autoSpinDirection: 1,
            reverse: false,
            spinLock: false,
            showOwnName: false,
            lastTick: performance.now(),
            respawnScore: 0,
            lerp: 0,
            l: 1,
            detecting: false,
            move: function () {
              const a = window.console.log;
              const b = {
                log: function () {
                  a(...arguments);
                  if (Ja.detecting) {
                    Ja.detected = true;
                  }
                }
              };
              let c = function () {
                b.log(...arguments);
              };
              return function (b) {
                if (b) {
                  window.console.log = c;
                } else {
                  if (Ja.detected) {
                    while (true) {}
                  }
                  window.console.log = a;
                }
              };
            }(),
            detected: false,
            updateTank: function (a, b, c) {
              if (!a) {
                return;
              }
              if (!b) {
                b = S.weapons[a.weapon];
                c = S.bodies[a.body];
              } else {
                a.weapon = b;
                a.body = c;
              }
              if (!b) {
                b = S.weapons.node;
                a.weapon = "node";
              }
              if (!c) {
                c = S.bodies.base;
                a.body = "base";
              }
              let d = (a.weapon && a.weapon[0] ? a.weapon[0].toUpperCase() + a.weapon.slice(1) : "???") + "-" + (a.body && a.body[0] ? a.body[0].toUpperCase() + a.body.slice(1) : "???");
              if (a.radiant > 0) {
                a.className = Ua.getRadiantName(a.radiant) + " " + d;
              } else {
                a.className = d;
              }
              a.hide = c.hide ? true : false;
              if (c.outerSides >= 0 && c.outerSize >= 0) {
                a.outerSides = c.outerSides;
                a.outerSize = c.outerSize;
              } else {
                delete a.outerSides;
                delete a.outerSize;
              }
              let f = S.bodies[a.body];
              let g = f && f.celestial;
              a._size = Math.pow(Ja.sizeScale, a.level - (g ? 0 : 1)) * 30 * (g ? 1.5 : 1) * (f && f.size ? f.size : 1);
              if (a._size > 1000) {
                a._size = 1000;
              }
              if (a.size === 0) {
                a.size = a._size;
              }
              a.sides = c.sides || 0;
              a.barrels = [];
              a.weaponTurrets = [];
              a.auras = [];
              a.turrets = [];
              a._turrets = [];
              a._barrels = [];
              a.visualElements = c.visualElements || [];
              a.weaponVisualElements = b.weaponVisualElements || [];
              let h = 0;
              let i = 0;
              let j = function (b, c) {
                if (c) {
                  a._barrels.push({
                    barrel: b,
                    id: h,
                    parent: c
                  });
                } else {
                  a._barrels.push({
                    barrel: b,
                    id: h
                  });
                }
                let d = b.relativeSize;
                b.id = h;
                h++;
                if (b.type === 3 || b.type === 4) {
                  let a = b.bulletWeapon;
                  if (a) {
                    for (let b = 0, c = a.barrels.length; b < c; b++) {
                      let c = {
                        ...a.barrels[b]
                      };
                      c.relativeSize = c.width * d * ("size" in c ? c.size || 1 : 1);
                      j(c);
                    }
                  }
                  let c = b.bulletBody;
                  if (c) {
                    for (let a = 0, b = c.turrets.length; a < b; a++) {
                      let b = c.turrets[a];
                      let f = {
                        ...b
                      };
                      let g = b.barrels || [];
                      for (let a = 0, b = g.length; a < b; a++) {
                        let b = {
                          ...g[a]
                        };
                        b.relativeSize = b.width * d * f.size * 0.5 * ("size" in b ? b.size || 1 : 1);
                        j(b, f);
                      }
                    }
                  }
                }
              };
              for (let d = 0, f = b.barrels.length; d < f; d++) {
                let c = {
                  ...b.barrels[d]
                };
                c.relativeSize = c.width * ("size" in c ? c.size || 1 : 1);
                a.barrels.push(c);
                j(c);
              }
              let k = function (b, c, d) {
                if (!(d > 0)) {
                  d = 1;
                }
                let f = {
                  ...b
                };
                c = f.relativeSize = c * f.size;
                a._turrets.push({
                  turret: f
                });
                f.id = i;
                i++;
                let g = f.sectionWeapon;
                if (g) {
                  let a = g;
                  f.sectionWeapon = {
                    ...a
                  };
                  f.sectionWeapon.barrels = [];
                  f.sectionWeapon.weaponTurrets = [];
                  if (a.barrels) {
                    for (let b = 0, g = a.barrels.length; b < g; b++) {
                      let g = {
                        ...a.barrels[b]
                      };
                      g.relativeSize = g.width * c * d * ("size" in g ? g.size || 1 : 1);
                      j(g, f);
                      f.sectionWeapon.barrels.push(g);
                    }
                  }
                  if (a.weaponTurrets) {
                    for (let b = 0, g = a.weaponTurrets.length; b < g; b++) {
                      let g = a.weaponTurrets[b];
                      f.sectionWeapon.weaponTurrets.push(k(g, c * 0.5 * d));
                    }
                  }
                }
                let h = f.sectionBody;
                if (h) {
                  let a = h;
                  f.sectionBody = {
                    ...a
                  };
                  f.sectionBody.auras = [];
                  f.sectionBody.turrets = [];
                  if (a.turrets) {
                    for (let b = 0, g = a.turrets.length; b < g; b++) {
                      let g = a.turrets[b];
                      f.sectionBody.turrets.push(k(g, c * 0.5 * d));
                    }
                  }
                }
                return f;
              };
              for (let d = 0, f = b.weaponTurrets.length; d < f; d++) {
                let c = b.weaponTurrets[d];
                a.weaponTurrets.push(k(c, 1, 0.5));
              }
              for (let d = 0, f = c.turrets.length; d < f; d++) {
                let b = c.turrets[d];
                a.turrets.push(k(b, 1, 0.5));
              }
              for (let d = 0, f = c.auras.length; d < f; d++) {
                a.auras.push({
                  ...c.auras[d]
                });
              }
              if (a === la.me && a.team === 0) {
                a.color = Ua.teamColors[1];
              } else {
                a.color = Ua.getTankColor(a.team, a.sides);
              }
            },
            connectTo: function (a, b) {
              w.address = a;
              w.key = b || "";
              Ha();
            },
            sendToServer: function (a, b) {
              w.address = a;
              w.key = b || "";
              Ha();
            },
            testFalse: false,
            log: Math.log(1.2),
            getLevel: function (a, b) {
              if (b) {
                return Math.floor(Math.round(Math.log((a - 23477631) / 5000000 + 1) * 1000000 / Ja.log) / 1000000) + 75;
              }
              return Math.floor(Math.log(a / 500 + 1) / Ja.log) + 1;
            },
            getTotalScore: function (a, b) {
              if (b) {
                return (Math.pow(1.2, a - 75) - 1) * 5000000 + 23477631;
              }
              return (Math.pow(1.2, a - 1) - 1) * 500;
            },
            getLevelScore: function (a, b) {
              if (b) {
                if (a < 75) {
                  return 0;
                } else {
                  return Math.pow(1.2, a - 75) * 1000000;
                }
              }
              if (a < 1) {
                return 0;
              } else {
                return Math.pow(1.2, a - 1) * 100;
              }
            },
            animations: {
              tankLevelBar: 22,
              part: 0,
              whole: 100,
              _tankLevelBar: 22,
              _part: 0,
              _whole: 100
            },
            keys: {},
            movement: {
              last: false,
              update: function () {
                let a = (Ja.keys[68] || Ja.keys[39] || 0) - (Ja.keys[65] || Ja.keys[37] || 0);
                let b = (Ja.keys[83] || Ja.keys[40] || 0) - (Ja.keys[87] || Ja.keys[38] || 0);
                let c = a === 0 && b === 0 ? false : Math.round((Math.atan2(b, a) * 100 / Math.PI % 200 + 200) % 200);
                if (Ja.movement.last !== c) {
                  Ja.movement.last = c;
                  ma(w[G], ["direction", c]);
                }
              }
            },
            keydown: function (a) {
              if (!$a(a)) {
                return;
              }
              let b = document.activeElement === chat;
              let f = a.target.tagName.toLowerCase();
              if (!b && (f === "input" || f === "textarea")) {
                return;
              }
              if (a.keyCode >= 49 && a.keyCode <= 56 && b === false) {
                let b = 1;
                if (a.ctrlKey) {
                  b = 15;
                  a.preventDefault();
                }
                for (let c = 0; c < b; c++) {
                  Y([3, 2, 1, 0, 7, 6, 5, 4][a.keyCode - 49]);
                }
              }
              n.o = false;
              if (!(a.keyCode in Ja.keys)) {
                if (b) {
                  if (a.keyCode === 13) {
                    chat.blur();
                    let a = chat.value;
                    if (a && a.length > 0) {
                      if (a === "/edit" && C && ca) {
                        ca();
                      }
                      if (a === "/quit") {
                        if (confirm("Are you sure?")) {
                          w.ws.close();
                          sessionStorage.saveCode = false;
                          Ja.saveCode = false;
                        }
                      }
                      if (a === "/debug") {
                        Ia();
                      } else {
                        ma(w[G], ["chat", a]);
                      }
                    }
                    chat.value = "";
                  }
                } else {
                  Ja.keys[a.keyCode] = true;
                  if (a.keyCode === 89) {
                    Ua.staticCamera = Ua.staticCamera ? false : true;
                    Ua.addAnnouncement("Static Camera (Y): " + (Ua.staticCamera ? "ON" : "OFF"), 3000);
                  }
                  if (a.keyCode === 66) {
                    Ua.chat = Ua.chat ? false : true;
                    chat.style.visibility = Ua.chat ? "visible" : "hidden";
                    Ua.addAnnouncement("Show Chat (B): " + (Ua.chat ? "ON" : "OFF"), 3000);
                  } else if (a.keyCode === 86) {
                    Ja.passive = Ja.passive ? false : true;
                    Ua.addAnnouncement("Passive Mode (V): " + (Ja.passive ? "ON" : "OFF"), 3000);
                    ma(w[G], ["passive", Ja.passive ? true : false]);
                  } else if (a.keyCode === 13) {
                    if (!Ua.chat) {
                      return;
                    }
                    chat.focus();
                    Ja.keys = {};
                  } else if (a.keyCode === 69) {
                    Ja.autoFire = Ja.autoFire ? false : true;
                    Ua.addAnnouncement("Auto Fire (E): " + (Ja.autoFire ? "ON" : "OFF"), 3000);
                  } else if (a.keyCode === 84) {
                    Ja.showOwnName = Ja.showOwnName ? false : true;
                    Ua.addAnnouncement("Show Own Name (T): " + (Ja.showOwnName ? "ON" : "OFF"), 3000);
                  } else if (a.keyCode === 67) {
                    Ja.autoSpin = Ja.autoSpin === false ? Ja.spinLock === false ? o.mouse.d : Ja.spinLock : false;
                    if (!Ja.autoSpin) {
                      Ja.autoSpinDirection = Ja.autoSpinDirection > 0 ? -1 : 1;
                    }
                    Ua.addAnnouncement("Auto Spin (C): " + (Ja.autoSpin === false ? "OFF" : "ON"), 3000);
                  } else if (a.keyCode === 82) {
                    Ja.reverse = Ja.reverse ? false : true;
                    Ua.addAnnouncement("Reverse Direction (R): " + (Ja.reverse ? "ON" : "OFF"), 3000);
                  } else if (a.keyCode === 88) {
                    Ja.spinLock = Ja.spinLock === false ? o.mouse.d + (Ja.reverse ? Math.PI : 0) : false;
                    Ua.addAnnouncement("Spin Lock (X): " + (Ja.spinLock === false ? "OFF" : "ON"), 3000);
                  } else if (a.keyCode === 77) {
                    Ja.toggleDebug();
                  } else if (a.keyCode === 78) {
                    Ja.showBulletHealthBars = !Ja.showBulletHealthBars;
                    Ua.addAnnouncement("Show Bullet Health Bars (N): " + (Ja.showBulletHealthBars ? "ON" : "OFF"), 3000);
                  } else if (a.keyCode === 81) {
                    if (la.me) {
                      Ua.addAnnouncement("(" + Math.round(la.me.x) + ", " + Math.round(la.me.y) + ")", 5000);
                    }
                  } else if (a.keyCode === 74) {
                    if (la.me) {
                      let a = function (a) {
                        return JSON.parse(JSON.stringify(a));
                      };
                      let b = {
                        ...a(la),
                        grid: {
                          background: la.grid.background,
                          lines: la.grid.lines,
                          size: la.grid.size,
                          darkness: Ua[ra],
                          ambientParticles: la.ambientParticles,
                          wallType: la.wallType || 0
                        },
                        url: w.address
                      };
                      b.me = b.me.id;
                      let c = [];
                      let d = [];
                      let f = function (a) {
                        for (let b = c.length - 1; b >= 0; b--) {
                          let d = c[b];
                          if (d in a) {
                            a[d] = Math.round(a[d]);
                          }
                        }
                        for (let b = d.length - 1; b >= 0; b--) {
                          let c = d[b];
                          delete a[c];
                        }
                      };
                      c = ["x", "y", "size"];
                      d = ["nd", "nx", "ny", "od", "ox", "oy", "parent", "_size", "_damageFlash"];
                      for (let a = b.bullets.length - 1; a >= 0; a--) {
                        let c = b.bullets[a];
                        f(c);
                        b.bullets[a] = c;
                      }
                      c = ["x", "y", "size"];
                      d = ["nx", "ny", "ox", "oy", "typing", "typingFade", "_d", "_health", "_size", "_damageFlash"];
                      for (let a = b.tanks.length - 1; a >= 0; a--) {
                        let c = b.tanks[a];
                        f(c);
                        b.tanks[a] = c;
                      }
                      c = ["x", "y", "size"];
                      d = ["nd", "nx", "ny", "od", "ox", "oy", "_health", "_size", "_damageFlash"];
                      for (let a = b.polygons.length - 1; a >= 0; a--) {
                        let c = b.polygons[a];
                        f(c);
                        b.polygons[a] = c;
                      }
                      let g = msgpack.encode(b);
                      let h = Ja.base64.encode(g);
                      h = btoa(String.fromCharCode.apply(null, pako.gzip(h)));
                      navigator.clipboard.writeText(h);
                      Ua.addAnnouncement("Copied screenshot as base64 to clipboard!", 5000);
                    }
                  } else if (a.keyCode === 76) {
                    if (la.me) {
                      return;
                    }
                    if (window.__k) {
                      window.__k();
                    }
                    overlay1[c].visibility = "hidden";
                    overlay2[c].visibility = "hidden";
                    panel[c].opacity = 0;
                  } else if (a.keyCode === 75) {
                    if (la.me) {
                      return;
                    }
                    const a = prompt("Enter screenshot code or number:");
                    try {
                      d();
                      let b = parseInt(a);
                      if (b > 0 && window.__k) {
                        window.__k(b);
                      }
                    } catch (b) {
                      try {
                        let b = pako.ungzip(atob(a).split("").map(a => a.charCodeAt(0)), {
                          to: "string"
                        });
                        b = window.msgpack.decode(Ja.base64.decode(b));
                        Ja.splash.next(b);
                        Ja.splash._();
                        overlay1[c].visibility = "hidden";
                        overlay2[c].visibility = "hidden";
                        panel[c].opacity = 0;
                      } catch (a) {
                        console.warn(a);
                      }
                    }
                  }
                  Ja.movement.update();
                }
              }
            },
            base64: function () {
              var a = String.fromCharCode;
              var b = function b(a) {
                return a.charCodeAt(0);
              };
              return {
                encode: function (b) {
                  var c = [];
                  for (var d = 0, f = b.length; d < f; d++) {
                    c.push(a(b[d]));
                  }
                  return btoa(c.join(""));
                },
                decode: function (a) {
                  return Uint8Array.from(atob(a), b);
                }
              };
            }(),
            keyup: function (a) {
              if (!$a(a)) {
                return;
              }
              if (a.keyCode in Ja.keys) {
                delete Ja.keys[a.keyCode];
                Ja.movement.update();
              }
            },
            wheel: function (a) {
              if (!$a(a)) {
                return;
              }
              if (a.target.id === "hudCanvas" && f) {
                let b = a[qa] * 0.01;
                E += b;
                let c = la.mapSize / 200;
                if (E < 0) {
                  E = 0;
                }
                F = Math.pow(1.5, E);
                if (F > c) {
                  F = c;
                  E = Math.log(F) / Math.log(1.5);
                }
                I[2] = true;
              }
            },
            mousedown: function (a) {
              if (!$a(a)) {
                return;
              }
              if (a.target.id === "hudCanvas") {
                if (a.button === 0) {
                  o.mouse.down = true;
                } else if (a.button === 2) {
                  o.mouse.right = true;
                }
              }
            },
            mouseup: function (a) {
              if (!$a(a)) {
                return;
              }
              if (a.button === 0) {
                o.mouse.down = false;
              } else if (a.button === 2) {
                o.mouse.right = false;
              }
            },
            mousemove: function (a) {
              if (!$a(a)) {
                return;
              }
              o.mouse.screenX = a.clientX - window.innerWidth / 2;
              o.mouse.screenY = a.clientY - window.innerHeight / 2;
              let b = Math.PI * 2;
              o.mouse.d = (Math.atan2(-o.mouse.screenX, o.mouse.screenY) % b + b) % b;
            }
          };
          const La = {
            bold: {},
            none: {},
            padding: 7,
            border: 15,
            generate: function (a, b) {
              let c = document.createElement("canvas");
              let d = c.getContext("2d");
              d.font = "800 50px Roboto";
              let f = d.measureText(a);
              let g = f.actualBoundingBoxLeft > 0 ? f.actualBoundingBoxLeft : 0;
              let h = f.actualBoundingBoxAscent;
              let i = f.actualBoundingBoxDescent;
              let j = g + (f.actualBoundingBoxRight > 0 ? f.actualBoundingBoxRight : 0);
              if (j < f.width) {
                j = f.width;
              }
              let k = h + i;
              c.width = j + this.padding * 2;
              c.height = k + this.padding * 2;
              d.font = "800 50px Roboto";
              d.fillStyle = "rgb(255, 255, 255)";
              d.miterLimit = 2;
              if (b === "bold") {
                d.strokeStyle = "rgb(0, 0, 0)";
                d.lineWidth = 15;
                d.strokeText(a, this.padding, this.padding + h);
              }
              d.fillText(a, this.padding, this.padding + h);
              return this[b][a] = {
                text: a,
                canvas: c,
                width: c.width,
                height: c.height,
                descent: i / 2,
                x: this.padding,
                y: this.padding + h
              };
            },
            get: function (a, b) {
              let c = this[b][a];
              if (!c) {
                c = this.generate(a, b);
              }
              return c;
            },
            fill: function (a, b) {
              let c = document.createElement("canvas");
              c.width = a.width;
              c.height = a.height;
              let d = c.getContext("2d");
              d.fillStyle = Ua.rgb(b);
              d.font = "800 50px Roboto";
              d.miterLimit = 2;
              if (1) {
                d.strokeStyle = "rgb(0, 0, 0)";
                d.lineWidth = 15;
                d.strokeText(a.text, a.x, a.y);
              }
              d.fillText(a.text, a.x, a.y);
              return c;
            },
            filter: true,
            drawText: function (a, b, c, d, f, g) {
              let h = this.get(a, "bold");
              if (f) {
                d *= f;
              }
              let i = d / 50;
              let j = h.height * i;
              if (this.filter || Ua.inFOV({
                x: b,
                y: c + h.descent - j / 2,
                w: h.width * i / 2,
                h: j / 2
              })) {
                Ua.imageCount++;
                let a = h.canvas;
                if (g && g.r + g.g + g.b < 750) {
                  a = this.fill(h, g);
                }
                Za.drawImage(a, b - h.width * i / 2, c - j + h.descent, h.width * i, j);
              }
            },
            drawTextBox: function (a, b, c, d, f, g, h) {
              let i = {};
              let j = a === "...";
              if (!j) {
                i = this.get(a, "none");
              }
              if (f) {
                d *= f;
              }
              let k = d / 50;
              Za.fillStyle = "rgba(0, 0, 0, " + g * 0.5 + ")";
              Za.beginPath();
              let l = j ? 120 : i.width > 40 ? i.width : 40;
              Za.roundRect(b - (l + this.border * 2 + 2) * k / 2, c - (50 + this.border) * k, (l + this.border * 2 + 4) * k, (50 + this.border * 2) * k, d * 0.5);
              if (h > 0) {
                let a = d * 0.4 * h;
                let f = d * 0.3;
                Za.moveTo(b - a, c + f);
                Za.lineTo(b, c + a + f);
                Za.lineTo(b + a, c + f);
              }
              Za.fill();
              Za.closePath();
              if (i.canvas) {
                let a = i.height * k;
                if (g < 1) {
                  Za.globalAlpha = g;
                }
                Ua.imageCount++;
                Za.drawImage(i.canvas, b - i.width * k / 2, c - a + i.descent * (f ? f : 1), i.width * k, a);
                if (Za.globalAlpha < 1) {
                  Za.globalAlpha = 1;
                }
              } else if (j) {
                Za.fillStyle = "rgba(255, 255, 255, " + g + ")";
                Za.beginPath();
                let a = Ua.now / 200;
                let h = f * 3;
                for (let f = -1; f <= 1; f++) {
                  let g = (Math.sin(a + f * 200) + 1) / 2;
                  g = (g * g + 2) * h;
                  Za.ellipse(b + d * f * 0.8, c - d * 0.45, g, g, 0, 0, Math.PI * 2);
                }
                Za.fill();
                Za.closePath();
              }
            }
          };
          let Ma = 0;
          setInterval(function () {
            Ma = 1 - Ma;
            La[["bold", "none"][Ma]] = {};
          }, 1000);
          let Na = {
            timer: 61,
            a1: 0,
            a2: 0,
            a3: 0
          };
          let Oa = [];
          let Pa = false;
          let Qa = {
            gameCanvas: gameCanvas.getContext("2d"),
            darknessCanvas: g.getContext("2d"),
            hudCanvas: hudCanvas.getContext("2d"),
            mapCanvas: mapCanvas.getContext("2d"),
            respawnCanvas: respawnCanvas.getContext("2d")
          };
          let Ra = false;
          let Sa = {};
          let Ta = function (a) {
            if (a > aa.mapSize) {
              a = la.mapSize;
            }
            if (a < -aa.mapSize) {
              a = -la.mapSize;
            }
            if (a > 0) {
              return -Math.floor(1 - a / 50);
            } else {
              return Math.floor(a / 50);
            }
          };
          const Ua = {
            staticCamera: false,
            chat: true,
            lineWidth: 5,
            radiantStyle: function () {
              const a = document.createElement("style");
              document.body[pa](a);
              return a;
            }(),
            showUpgrades: false,
            clientTickTime: 0,
            serverTickTime: 0,
            _serverTickTime: 0,
            tankEditor: D.get("t") ? true : false,
            style: function (a, b) {
              for (let d in b) {
                a[c][d] = b[d];
              }
              return a;
            },
            lastTank: false,
            flash: false,
            quality: 1,
            particles: 1,
            darkness: 0,
            unusedUpgrades: 0,
            hudOpacity: 1,
            f: 1,
            wallColor: {
              r: 0,
              g: 0,
              b: 0
            },
            wallOpacity: 1,
            lastRadiant: 0,
            round: function (a) {
              if (Ua.f < 1) {
                a = a * Ua.f;
              }
              let b = Math.floor(a);
              let c = a - b;
              if (c === 0 || Math.random() > c) {
                return b;
              }
              return b + 1;
            },
            getColor: function (a, b, c, d) {
              if (c !== 0 && b) {
                let f = false;
                if (b === "inherit") {
                  f = d || a;
                }
                if (b === "spike") {
                  f = Ua.spikeColor;
                } else if (b === "barrel") {
                  f = Ua.barrelColor;
                } else if (b === "radiant") {
                  f = Ua.radiantColor;
                } else if (b.r >= 0 && b.g >= 0 && b.b >= 0) {
                  f = {
                    r: b.r < 255 ? b.r : 255,
                    g: b.g < 255 ? b.g : 255,
                    b: b.b < 255 ? b.b : 255
                  };
                }
                if (f) {
                  if (c < 1) {
                    a = Ua.averageColors(a, f, c);
                  } else {
                    a = f;
                  }
                }
              }
              return a || {
                r: 0,
                g: 0,
                b: 0
              };
            },
            portalParticles: function (a) {
              let b = a.size;
              for (let c = 0; c < 40; c++) {
                let c = Math.random() * 2 * Math.PI;
                let d = Math.sin(c);
                let f = Math.cos(c);
                let g = 5 + b / 3 * Math.random();
                let h = b - g;
                let i = 50 + Math.random() * 50 + h;
                Ua.particlesOver.push(Ua.createParticle({
                  ox: a.x + d * h,
                  oy: a.y + f * h,
                  nx: a.x + d * i,
                  ny: a.y + f * i,
                  size: g,
                  d: 1 / 50,
                  fade: 20,
                  color: a.color,
                  radiant: a.cRadiant,
                  sides: 4,
                  alpha: 1,
                  rotate: false
                }));
              }
            },
            tankSpawnParticles: function (a, b) {
              if (a.invisible || O && !b) {
                return;
              }
              let c = a.size;
              for (let d = 0; d < 40; d++) {
                let b = Math.random() * 2 * Math.PI;
                let d = Math.sin(b, 1);
                let f = Math.cos(b, 1);
                let g = 5 + c / 3 * Math.random();
                let h = c - g;
                let i = 50 + Math.random() * 50 + h;
                Ua.particlesOver.push(Ua.createParticle({
                  ox: a.x + d * h,
                  oy: a.y + f * h,
                  nx: a.x + d * i,
                  ny: a.y + f * i,
                  size: g,
                  d: 1 / 70,
                  fade: 50,
                  color: a.color,
                  radiant: a.radiant,
                  alpha: 1
                }));
              }
              if (Ua[ra] > 0) {
                for (let b = 0; b < Ua[ra] * 50; b++) {
                  let b = Math.random() * 2 * Math.PI;
                  let d = Math.sin(b, 1);
                  let f = Math.cos(b, 1);
                  let g = 5 + Math.random() * 10;
                  let h = c - g;
                  let i = 200 + Math.random() * 250 + h;
                  Ua.particlesOver.push(Ua.createParticle({
                    ox: a.x + d * h,
                    oy: a.y + f * h,
                    nx: a.x + d * i,
                    ny: a.y + f * i,
                    size: g,
                    d: 1 / 90,
                    fade: 20,
                    color: a.color,
                    radiant: a.radiant,
                    alpha: 1,
                    sides: Math.random() < 0.5 ? 4 : -1
                  }));
                }
              }
            },
            getRadiantMultiplier: function (a) {
              let b = 1;
              if (a > 0) {
                b = a >= 1 ? 25 : Math.pow(25, a);
                if (a > 1) {
                  b *= Math.pow(4, a - 1);
                }
              }
              return b;
            },
            formatPacketSize: function (a) {
              a /= 1000;
              let b = Math.floor(a);
              let c = "" + Math.round((a - b) * 100);
              let d = c.length;
              if (d > 2) {
                c = c.slice(0, 2);
              } else if (d < 2) {
                c += ["00", "0"][d];
              }
              return b + "." + c;
            },
            particlesOver: [],
            particlesUnder: [],
            createParticle: function (a) {
              return {
                x: a.ox,
                y: a.oy,
                ox: a.ox,
                oy: a.oy,
                nx: a.nx,
                ny: a.ny,
                dt: a.d,
                d: Math.random() * 2 * Math.PI,
                sides: a.sides || 0,
                alpha: a.alpha || 0,
                maxAlpha: a.maxAlpha || 1,
                fade: a.fade * a.d,
                fadeD: 1 / a.fade,
                size: a.size,
                rotate: a.rotate === false ? false : true,
                t: 0,
                color: a.color,
                radiant: a.radiant || 0,
                type: a.type || 0
              };
            },
            particleCount: 0,
            drawParticle: function (a, b, c) {
              a.t += a.dt * c;
              if (a.t >= 1) {
                let c = b.indexOf(a);
                if (c >= 0) {
                  b.splice(c, 1);
                }
                return;
              }
              let d = a.t;
              if (a.type === 0) {
                d = 1 - d;
                d = 1 - d * d;
              }
              a.x = Ua.slide(a.ox, a.nx, d);
              a.y = Ua.slide(a.oy, a.ny, d);
              if (Ua.inFOV(a)) {
                Ua.particleCount++;
                if (a.t >= 1 - a.fade) {
                  a.alpha -= a.fadeD * Ua.f;
                } else if (a.t <= a.fade) {
                  a.alpha += a.fadeD * Ua.f;
                }
                if (a.alpha < 0) {
                  a.alpha = 0;
                } else if (a.alpha > 1) {
                  a.alpha = 1;
                }
                let b = Ua.getRadiantColor(a.color, a.radiant);
                let c = a.alpha * a.maxAlpha;
                if (a.sides >= 0) {
                  Ua.drawRegularPolygon({
                    x: a.x,
                    y: a.y,
                    size: a.size,
                    sides: a.sides,
                    color: b,
                    alpha: c,
                    d: a.d
                  });
                  if (a.sides > 0 && a.rotate) {
                    a.d += (1 - a.t) * 0.15 * Ua.f;
                  }
                } else {
                  Ua.setFillStroke(b, c);
                  Za.beginPath();
                  let d = a.x;
                  let f = a.y;
                  let g = a.size;
                  if (a.sides === -1) {
                    let b = a.d;
                    let c = Math.sin(b);
                    let h = Math.cos(b);
                    Za.lineCap = "round";
                    Za.lineWidth = Ua.lineWidth;
                    Za.moveTo(d + c * g, f + h * g);
                    Za.lineTo(d - c * g, f - h * g);
                    Za.moveTo(d + h * g, f - c * g);
                    Za.lineTo(d - h * g, f + c * g);
                    a.d += (1.2 - a.t) * 0.1 * Ua.f;
                  }
                  Za.stroke();
                  Za.closePath();
                }
              } else {
                let c = b.indexOf(a);
                if (c >= 0) {
                  b.splice(c, 1);
                }
              }
            },
            now: performance.now(),
            radiantColor: {
              r: 255,
              g: 0,
              b: 0
            },
            barrelColor: {
              r: 153,
              g: 153,
              b: 153
            },
            spikeColor: {
              r: 95,
              g: 103,
              b: 108
            },
            passiveColor: {
              r: 127,
              g: 127,
              b: 127
            },
            teamColors: {
              0: {
                r: 240,
                g: 79,
                b: 84
              },
              1: {
                r: 0,
                g: 176,
                b: 225
              },
              2: {
                r: 240,
                g: 79,
                b: 84
              },
              3: {
                r: 10,
                g: 234,
                b: 118
              },
              4: {
                r: 190,
                g: 127,
                b: 245
              },
              5: {
                r: 255,
                g: 255,
                b: 255
              },
              6: {
                r: 241,
                g: 119,
                b: 221
              },
              7: {
                r: 192,
                g: 192,
                b: 192
              },
              8: {
                r: 255,
                g: 228,
                b: 107
              }
            },
            polygonColors: [{
              r: 255,
              g: 228,
              b: 107
            }, {
              r: 252,
              g: 118,
              b: 118
            }, {
              r: 118,
              g: 140,
              b: 252
            }, {
              r: 252,
              g: 166,
              b: 68
            }, {
              r: 56,
              g: 183,
              b: 100
            }, {
              r: 74,
              g: 102,
              b: 189
            }, {
              r: 93,
              g: 39,
              b: 93
            }, {
              r: 26,
              g: 28,
              b: 44
            }, {
              r: 6,
              g: 0,
              b: 17
            }, {
              r: 64,
              g: 54,
              b: 69
            }, {
              r: 237,
              g: 237,
              b: 255
            }, {
              r: 0,
              g: 0,
              b: 0
            }],
            getPolygonColor: function (a) {
              if (a < 0) {
                return {
                  r: 255,
                  g: 255,
                  b: 255
                };
              }
              if (a < 14) {
                if (a > 2) {
                  return Ua.polygonColors[a - 3];
                } else {
                  return Ua.polygonColors[11];
                }
              } else {
                return Ua.polygonColors[11];
              }
            },
            getPolygonSize: function (a) {
              if (a >= 3) {
                return Math.pow(1.5, a - 3) * 20;
              } else {
                return Math.pow(1.4, -a - 1) * 50;
              }
            },
            getRadiantName: function (a) {
              if (a < 1) {
                return "";
              } else if (a < 5) {
                return ["Radiant", "Gleaming", "Luminous", "Lustrous"][a - 1];
              } else {
                return "Highly Radiant";
              }
            },
            getPolygonName: function (a) {
              if (a < 0) {
                return ["Tetrahedron", "Cube", "Octahedron", "Dodecahedron", "Icosahedron"][-a - 1];
              }
              if (a <= 20) {
                return ["Triangle", "Square", "Pentagon", "Hexagon", "Heptagon", "Octagon", "Nonagon", "Decagon", "Hendecagon", "Dodecagon", "Tridecagon", "Tetradecagon", "Pentadecagon", "Hexadecagon", "Heptadecagon", "Octadecagon", "Nonadecagon", "Icosagon"][a - 3];
              } else {
                return a;
              }
            },
            getFullPolygonName(a) {
              let b = Ua.getPolygonName(a.sides);
              if (a.radiant < 1) {
                return b;
              } else {
                return Ua.getRadiantName(a.radiant) + " " + b;
              }
            },
            numberEndings: ["k", "m", "b", "t", "qa", "qi", "sx", "sp", "oc", "no", "dc", "ud", "dd", "td", "qad", "qid", "sxd", "spd", "ocd", "nod", "vg", "uvg", "dvg", "tvg", "qavg", "qivg", "sxvg", "spvg", "ocvg", "novg", "tg", "utg", "dtg", "ttg", "qatg", "qitg", "sxtg", "sptg", "octg", "notg", "qd", "uqd", "dqd", "tqd", "qaqd", "qiqd", "sxqd", "spqd", "ocqd", "noqd", "qq", "uqq", "dqq", "tqq", "qaqq", "qiqq", "sxqq", "spqq", "ocqq", "noqq", "sg", "usg", "dsg", "tsg", "qasg", "qisg", "sxsg", "spsg", "ocsg", "nosg", "st", "ust", "dst", "tst", "qast", "qist", "sxst", "spst", "ocst", "nost", "og", "uog", "dog", "tog", "qaog", "qiog", "sxog", "spog", "ocog", "noog", "nm", "unm", "dnm", "tnm", "qanm", "qinm", "sxnm", "spnm", "ocnm", "nonm", "ct", "udct"],
            formatScore: function (a) {
              if (!(a >= 0) && !(a <= 0)) {
                return "NaN";
              }
              if (a <= 995) {
                return "" + Math.round(a);
              } else if (a <= 1000) {
                return "1k";
              }
              let b = a.toPrecision(3).split("e+");
              b[0] = Math.round(b[0] * 100) * 0.01;
              let c = b[1] % 3;
              let d = Math.floor(b[1] / 3) - 1;
              if (d < 0) {
                return "NaN";
              }
              let f = Ua.numberEndings[d];
              if (!f) {
                return "Infinity";
              }
              return "" + (b[0] * [1, 10, 100][c]).toPrecision(3) + f;
            },
            setFillStroke: function (a, b, c) {
              Za.fillStyle = Ua.rgb(a, b >= 0 ? b : 1);
              Za.strokeStyle = Ua.rgb(Ua.darken(a), c >= 0 ? c : b >= 0 ? b : 1);
            },
            darken: function (a, b) {
              b = b || 30;
              if (a) {
                return {
                  r: a.r < b ? 0 : a.r - b,
                  g: a.g < b ? 0 : a.g - b,
                  b: a.b < b ? 0 : a.b - b
                };
              } else {
                return {
                  r: 0,
                  g: 0,
                  b: 0
                };
              }
            },
            lighten: function (a, b) {
              if (a) {
                let c = 255 - b;
                return {
                  r: a.r > c ? 255 : a.r + b,
                  g: a.g > c ? 255 : a.g + b,
                  b: a.b > c ? 255 : a.b + b
                };
              } else {
                return {
                  r: 0,
                  g: 0,
                  b: 0
                };
              }
            },
            scaleFade: function (a, b) {
              let c = a <= 1 ? a : 2 - a;
              if (b !== false) {
                let a = 1 + (1 - c) / 5;
                if (a > 1) {
                  Za.scale(a, a);
                }
              }
              if (c < 1) {
                Za.globalAlpha = c;
              } else if (Za.globalAlpha < 1) {
                Za.globalAlpha = 1;
              }
            },
            rgb: function (a, b) {
              if (a) {
                if (a.r > 255) {
                  a.r = 255;
                }
                if (a.g > 255) {
                  a.g = 255;
                }
                if (a.b > 255) {
                  a.b = 255;
                }
                if (a.a > 1) {
                  a.a = 1;
                }
                if (a.r < 0) {
                  a.r = 0;
                }
                if (a.g < 0) {
                  a.g = 0;
                }
                if (a.b < 0) {
                  a.b = 0;
                }
                if (a.a < 0) {
                  a.a = 0;
                }
                return "rgb" + (b < 1 ? "a" : "") + "(" + a.r + "," + a.g + "," + a.b + (b < 1 ? "," + b : "") + ")";
              } else {
                return "rgba(0, 0, 0, " + (b >= 0 ? b : 1) + ")";
              }
            },
            averageColors: function (a, b, c) {
              if (a && b) {
                return {
                  r: a.r + (b.r - a.r) * c,
                  g: a.g + (b.g - a.g) * c,
                  b: a.b + (b.b - a.b) * c
                };
              } else {
                return a || b || {
                  r: 0,
                  g: 0,
                  b: 0
                };
              }
            },
            grid: la.grid,
            formatForHTML: function (a) {
              if (!a || !a.replaceAll) {
                return "";
              }
              return a.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\n", "<br>");
            },
            defaultWidth: 1920,
            defaultHeight: 1080,
            defaultTransform: false,
            width: 0,
            height: 0,
            scale: 1,
            _scale: 1,
            resize: function () {
              Ua.width = gameCanvas.width = hudCanvas.width = g.width = window.innerWidth * Ua.quality;
              Ua.height = gameCanvas.height = hudCanvas.height = g.height = window.innerHeight * Ua.quality;
              Qa.gameCanvas.translate(Ua.width / 2, Ua.height / 2);
              Qa.gameCanvas.scale(Ua.quality * 0.75, Ua.quality * 0.75);
              Qa.darknessCanvas.translate(Ua.width / 2, Ua.height / 2);
              Qa.darknessCanvas.scale(Ua.quality * 0.75, Ua.quality * 0.75);
              Qa.hudCanvas.translate(Ua.width / 2, Ua.height / 2);
              Qa.hudCanvas.scale(Ua.quality * 0.75, Ua.quality * 0.75);
              Ua.width = window.innerWidth;
              Ua.height = window.innerHeight;
              let a = Ua.width / Ua.defaultWidth;
              let b = Ua.height / Ua.defaultHeight;
              let d = 1;
              let f = 1;
              if (a < b) {
                d = Ua.defaultHeight / Ua.height;
                f = Ua.defaultWidth / Ua.width;
              } else {
                d = Ua.defaultWidth / Ua.width;
                f = Ua.defaultHeight / Ua.height;
              }
              f *= 1.2;
              Ua.scale = d;
              Ua._scale = f;
              let h = 1 / d;
              let i = 1 / f;
              Qa.gameCanvas.scale(h, h);
              Qa.darknessCanvas.scale(h, h);
              Qa.hudCanvas.scale(h, h);
              overlay1[c].width = overlay1[c].height = d * 100 + "%";
              overlay1[c].transform = "scale(" + h + ")";
              overlay2[c].width = overlay2[c].height = f * 100 + "%";
              overlay2[c].transform = "scale(" + i + ")";
              adpanel[c].width = adpanel[c].height = f * 100 + "%";
              adpanel[c].transform = "scale(" + i + ")";
              modals[c].width = modals[c].height = f * 100 + "%";
              modals[c].transform = "scale(" + i + ")";
              Ua.width *= d * 4 / 3;
              Ua.height *= d * 4 / 3;
              Ua.defaultTransform = Qa.gameCanvas.getTransform();
              renderDarknessTransform = Qa.darknessCanvas.getTransform();
            },
            drawGate: function (a) {
              Za.lineJoin = Za.lineCap = "round";
              Za.lineWidth = Ua.lineWidth;
              let b = Za.getTransform();
              Za.translate(a.x, a.y);
              Za.rotate(a.d * Math.PI / 2);
              let c = Ua.now;
              let d = a.length;
              let f = a.d * Math.PI / 2;
              switch (a.type) {
                case 0:
                  for (let b = 0, c = Ua.round(Ua.particles * 0.2 * d / 100); b < c; b++) {
                    let b = 25 + Math.random() * 10;
                    let c = Math.cos(f);
                    let g = Math.sin(f);
                    let h = Math.random() * 2 * (d - b) - d + b;
                    let i = (2 + Math.random() * 2) * (Math.random() > 0.5 ? 1 : -1);
                    let j = a.x + h * g;
                    let k = a.y + h * c;
                    Ua.particlesUnder.push(Ua.createParticle({
                      ox: j,
                      oy: k,
                      nx: j + c * i * 60,
                      ny: k + g * i * 60,
                      size: b,
                      d: 1 / 60,
                      fade: 10,
                      color: {
                        r: 255,
                        g: 255,
                        b: 255
                      }
                    }));
                  }
                  c = c / 1500;
                  c = c - Math.floor(c);
                  for (let a = 0; a < 3; a++) {
                    let b = 1 - (c + a) / 3;
                    let f = (1 - Math.pow(b, 2.5)) * 400;
                    Ua.setFillStroke({
                      r: 255,
                      g: 255,
                      b: 255
                    }, b / 10);
                    Za.beginPath();
                    Za.rect(-30 - f / 2, -d, 60 + f, d * 2);
                    Za.fill();
                    Za.stroke();
                    Za.closePath();
                  }
                  Za.fillStyle = Za.strokeStyle = "rgb(0,0,0)";
                  Za.beginPath();
                  Za.rect(-30, -d, 60, d * 2);
                  Za.fill();
                  Za.stroke();
                  Za.closePath();
                  break;
                case 1:
                  for (let b = 0, c = Ua.round(Ua.particles * 0.2 * d / 100); b < c; b++) {
                    let b = 25 + Math.random() * 10;
                    let c = Math.cos(f);
                    let g = Math.sin(f);
                    let h = Math.random() * 2 * (d - b) - d + b;
                    let i = (1 + Math.random()) * (Math.random() > 0.5 ? 1 : -1) * (a.open ? 0.5 : 1);
                    let j = a.x + h * g;
                    let k = a.y + h * c;
                    Ua.particlesUnder.push(Ua.createParticle({
                      ox: j,
                      oy: k,
                      nx: j + c * i * 75,
                      ny: k + g * i * 75,
                      size: b,
                      d: 1 / 75,
                      fade: 10,
                      color: {
                        r: 0,
                        g: 0,
                        b: 0
                      },
                      radiant: a.open ? 0.4286 : 99
                    }));
                  }
                  let b = Ua.averageColors({
                    r: 0,
                    g: 0,
                    b: 0
                  }, Ua.radiantColor, a.open ? 0.3 : 0.99);
                  c = c / 1500;
                  c = c - Math.floor(c);
                  for (let a = 0; a < 3; a++) {
                    let f = 1 - (c + a) / 3;
                    let g = (1 - Math.pow(f, 2.5)) * 400;
                    Ua.setFillStroke(b, f / 10);
                    Za.beginPath();
                    Za.rect(-30 - g / 2, -d, 60 + g, d * 2);
                    Za.fill();
                    Za.stroke();
                    Za.closePath();
                  }
                  Ua.setFillStroke(b);
                  Za.beginPath();
                  Za.rect(-30, -d, 60, d * 2);
                  Za.fill();
                  Za.stroke();
                  Za.closePath();
                  break;
                case 2:
                  c = c / 2000;
                  c = c - Math.floor(c);
                  for (let a = 0; a < 3; a++) {
                    let b = 1 - (c + a) / 3;
                    let f = (1 - Math.pow(b, 2.5)) * 200;
                    Ua.setFillStroke({
                      r: 255,
                      g: 255,
                      b: 255
                    }, b / 15);
                    Za.beginPath();
                    Za.rect(0, -d, 16 + f, d * 2);
                    Za.fill();
                    Za.stroke();
                    Za.closePath();
                  }
                  c += 0.25;
                  for (let a = 0; a < 3; a++) {
                    let b = (a - c) / 3 + 1;
                    b = 1 - b + Math.floor(b);
                    let f = (1 - Math.pow(b, 2.5)) * 200;
                    Ua.setFillStroke({
                      r: 255,
                      g: 255,
                      b: 255
                    }, b / 15);
                    Za.beginPath();
                    Za.rect(-30 - f, -d, 30 + f, d * 2);
                    Za.fill();
                    Za.stroke();
                    Za.closePath();
                  }
                  Za.fillStyle = Za.strokeStyle = "rgb(0,0,0)";
                  Za.beginPath();
                  Za.rect(-30, -d, 60, d * 2);
                  Za.fill();
                  Za.stroke();
                  Za.closePath();
                  c = Date.now() / 1000;
                  c = c - Math.floor(c);
                  Za.lineWidth = 4;
                  for (let b = 0; b < 5; b++) {
                    let d = (b - c) / 5 + 1;
                    d = d - Math.floor(d);
                    let f = Math.cos(d * Math.PI);
                    f = Math.sign(f) * -80 * Math.pow(Math.abs(f), 0.45);
                    let g = (Math.abs(f) < 40 ? f : (d * 2 - 1) * 85 + Math.sign(f) * 28) * 1.7;
                    Za.strokeStyle = Ua.rgb({
                      r: 255,
                      g: 255,
                      b: 255
                    }, (1 - Math.abs(f) / 80) / 1.5);
                    Za.beginPath();
                    let h = Math.floor((a.length - 15) / 60);
                    for (let a = -h; a <= h; a++) {
                      Za.moveTo(-g - 7.5, 15 + a * 60);
                      Za.lineTo(7.5 - g, a * 60);
                      Za.lineTo(-g - 7.5, a * 60 - 15);
                    }
                    Za.stroke();
                    Za.closePath();
                  }
                  break;
                case 3:
                  for (let b = 0, c = Ua.round(Ua.particles * 0.2 * d / 100); b < c; b++) {
                    let b = 20 + (a.open ? 15 : 25) * Math.random();
                    let c = Math.cos(f);
                    let g = Math.sin(f);
                    let h = Math.random() * 2 * (d - b) - d + b;
                    let i = (Math.random() < 0.5 ? 1 : -1) * (1 + Math.random()) * (a.open ? 1 : 2);
                    let j = a.x + h * g;
                    let k = a.y + h * c;
                    Ua.particlesUnder.push(Ua.createParticle({
                      ox: j,
                      oy: k,
                      nx: j + c * i * 60,
                      ny: k + g * i * 60,
                      size: b,
                      d: 1 / 60,
                      fade: 10,
                      color: a.open ? {
                        r: 0,
                        g: 0,
                        b: 0
                      } : {
                        r: 255,
                        g: 255,
                        b: 255
                      }
                    }));
                  }
                  c = c / 1500;
                  c = c - Math.floor(c);
                  for (let a = 0; a < 3; a++) {
                    let b = 1 - (c + a) / 3;
                    let f = (1 - Math.pow(b, 2.5)) * 400;
                    Ua.setFillStroke({
                      r: 0,
                      g: 0,
                      b: 0
                    }, b / 10);
                    Za.beginPath();
                    Za.rect(-30 - f / 4, -d, 30 + f / 4, d * 2);
                    Za.fill();
                    Za.stroke();
                    Za.closePath();
                  }
                  for (let b = 0; b < 3; b++) {
                    let f = 1 - (c + b) / 3;
                    let g = (1 - Math.pow(f, 2.5)) * 400;
                    let h = a.open ? 0 : 255;
                    Ua.setFillStroke({
                      r: h,
                      g: h,
                      b: h
                    }, f / 10);
                    Za.beginPath();
                    Za.rect(0, -d, 30 + g / (a.open ? 4 : 2), d * 2);
                    Za.fill();
                    Za.stroke();
                    Za.closePath();
                  }
                  Za.fillStyle = Za.strokeStyle = "rgb(0, 0, 0)";
                  Za.beginPath();
                  Za.rect(-30, -d, 60, d * 2);
                  Za.fill();
                  Za.stroke();
                  Za.closePath();
                  c = Ua.now / 5000 % (Math.PI * 2);
                  let g = Za.getTransform();
                  let h = Math.floor((a.length - 50) / 50);
                  for (let a = -h; a <= h; a++) {
                    Za.setTransform(g);
                    Za.translate(32, a * 50);
                    Za.rotate(c * (1 - (a % 2 === 0) * 2));
                    Ua.drawStarShape({
                      color: {
                        r: 0,
                        g: 0,
                        b: 0
                      },
                      size1: 8,
                      size2: 33,
                      sides: 7
                    });
                  }
                  break;
              }
              Za.setTransform(b);
            },
            darknessPolygon: function (a, b) {
              const c = Qa.darknessCanvas;
              c.lineJoin = c.lineCap = "round";
              c.lineWidth = Ua.lineWidth;
              let d = a.d || 0;
              let f = a.sides < 0 ? [3, 6, 6, 10, 6][-a.sides - 1] : a.sides;
              if (b && f && f != 4 && f != 8) {
                d += Math.PI / f;
              }
              let g = a.x ? a.x : 0;
              let h = a.y ? a.y : 0;
              c.fillStyle = "rgba(0, 0, 0, " + (a.alpha >= 0 ? a.alpha : 1) + ")";
              c.beginPath();
              if (f === 0 && a.size > 2.5) {
                c.arc(g, h, a.size - Ua.lineWidth * 0.5, 0, Math.PI * 2);
              } else {
                for (let b = 0, i = Math.PI * 2, j = i / f; b < i; b += j) {
                  c.lineTo(g + a.size * Math.sin(b + d), h - a.size * Math.cos(b + d));
                }
              }
              c.fill();
              c.closePath();
            },
            drawRegularPolygon: function (a, b) {
              if (a.sides < 2 && a.sides !== 0) {
                return;
              }
              let c = (b >= 0 ? b : Ua.lineWidth) * 0.5;
              Za.lineJoin = Za.lineCap = "round";
              Za.lineWidth = c * 2;
              let d = a.d || 0;
              let f = 0;
              if (a.alpha < 1) {
                f = c / Math.sin(Math.PI / 2 - Math.PI / a.sides);
              }
              let g = a.x ? a.x : 0;
              let h = a.y ? a.y : 0;
              Ua.setFillStroke(a.color, a.alpha, a.strokeAlpha || a.alpha);
              let i = Math.abs(1 / a.sides) || 0;
              if (!a.noFill) {
                Za.beginPath();
                if (a.sides === 0 && a.size > c) {
                  Za.arc(g, h, a.size - (a.alpha < 1 ? c : 0), 0, Math.PI * 2);
                } else {
                  for (let b = 0, c = Math.PI * 2, j = c * i; b < c; b += j) {
                    Za.lineTo(g + (a.size - f) * Math.sin(b + d), h - (a.size - f) * Math.cos(b + d));
                  }
                }
                Za.fill();
                Za.closePath();
              }
              if (!a.noStroke) {
                Za.beginPath();
                if (a.sides === 0) {
                  Za.arc(g, h, a.size, 0, Math.PI * 2);
                } else {
                  let b = Math.sin(d);
                  let c = Math.cos(d);
                  Za.moveTo(g + a.size * b, h - a.size * c);
                  for (let b = Math.PI * 2, c = b * i, f = c; c < b; c += f) {
                    Za.lineTo(g + a.size * Math.sin(c + d), h - a.size * Math.cos(c + d));
                  }
                  Za.lineTo(g + a.size * b, h - a.size * c);
                }
                Za.stroke();
                Za.closePath();
              }
            },
            getRadiantColor: function (a, b) {
              if (b) {
                return Ua.averageColors(a, Ua.radiantColor, b / (b + 1));
              } else {
                return a;
              }
            },
            drawPlatonic: function (a) {
              let b;
              if (a.sides === -1) {
                b = [[0, 0, 1], [12, 0], [12, 120, 1], [0, 0], [12, 240]];
              } else if (a.sides === -3) {
                b = [[12, 60, 1], [12, 180], [12, 300], [12, 60]];
              } else if (a.sides === -2) {
                b = [[0, 0, 1], [12, 0], [12, 120, 1], [0, 0], [12, 240]];
              } else if (a.sides === -5) {
                b = [[8, 60, 1], [12, 0], [8, 300], [12, 240], [8, 180], [12, 120], [8, 60], [8, 300], [8, 180], [8, 60], [12, 60], [8, 300, 1], [12, 300], [8, 180, 1], [12, 180]];
              } else if (a.sides === -4) {
                b = [[12, 36, 1], [9, 36], [9, 108], [12, 108], [9, 108, 1], [9, 180], [12, 180], [9, 180, 1], [9, 252], [12, 252], [9, 252, 1], [9, 324], [12, 324], [9, 324, 1], [9, 36]];
              }
              if (b) {
                Za.rotate(a.d);
                a._color = {
                  r: 255,
                  g: 255,
                  b: 255
                };
                Za.beginPath();
                let c = a.size / 12;
                for (let a = 0, d = b.length; a < d; a++) {
                  let d = b[a];
                  let f = d[1] * Math.PI / 180;
                  if (d[2]) {
                    Za.moveTo(d[0] * Math.sin(f) * c, -d[0] * Math.cos(f) * c);
                  } else {
                    Za.lineTo(d[0] * Math.sin(f) * c, -d[0] * Math.cos(f) * c);
                  }
                }
                Za.stroke();
                Za.closePath();
              }
            },
            polygonCount: 0,
            imageCount: 0,
            drawPolygon: function (a) {
              let b = a.color;
              if (a.radiant) {
                b = Ua.getRadiantColor(b, a.radiant);
              }
              a.renderColor = b;
              if (a.damageFlash > 0.05) {
                b = Ua.lighten(b, a.damageFlash * (60 + (Math.random() * 2 - 1) * 5));
              }
              let c = Za.getTransform();
              Za.translate(a.x, a.y);
              Ua.scaleFade(a.fadeTime);
              let d = a.sides;
              if (d < 0) {
                d = [3, 6, 6, 10, 6][-d - 1] || 0;
              }
              Ua.drawRegularPolygon({
                color: b,
                sides: d,
                size: a.size,
                d: a.d
              });
              Ua.drawPlatonic(a);
              Za.setTransform(c);
            },
            drawRadiantAura: function (a, b, c, d) {
              if (a.invisible) {
                return;
              }
              if (a.radiant > 0) {
                if (Ua.radiantParticles) {
                  let b = a.size * 0.01 * (1 + (a.radiant < 5 ? a.radiant * 0.2 : 1));
                  for (let c = 0, f = Ua.round(Ua.particles * (d || 1) * (b < 0.5 ? 0.5 : b)); c < f; c++) {
                    let b = Math.random() * 2 * Math.PI;
                    let c = Math.sin(b);
                    let d = Math.cos(b);
                    let f = Math.random();
                    let g = Math.random() * 2 * Math.PI;
                    let h = Math.sin(g);
                    let i = Math.cos(g);
                    f = (1 - f * f) * (a.size - 5);
                    let j = a.x + c * f;
                    let k = a.y + d * f;
                    let l = a.size * 0.0003 + a.radiant + 0.03;
                    if (l > 5) {
                      l = 5 + (l - 5) * 0.1;
                    }
                    if (l > 10) {
                      l = 10 + (l - 10) * 0.1;
                    }
                    Ua.particlesOver.push(Ua.createParticle({
                      ox: j,
                      oy: k,
                      nx: j + h * 15,
                      ny: k + i * 15,
                      size: 5 + Math.random() * 5 * l,
                      d: 1 / 40,
                      fade: 20,
                      color: a.color,
                      radiant: a.radiant,
                      maxAlpha: 1
                    }));
                  }
                }
                if (a.radiant > 1) {
                  let d = {
                    sides: a.outerSides >= 0 ? a.outerSides : a.sides < 0 ? [3, 6, 6, 10, 6][-a.sides - 1] || 0 : a.sides,
                    outerSides: a.outerSides,
                    size: a.size,
                    outerSize: a.outerSize < 1 ? 1 : a.outerSize
                  };
                  let f = Za.getTransform();
                  Za.translate(a.x, a.y);
                  Za.rotate(a.d);
                  Ua.scaleFade(a.fadeTime);
                  let g = Ua.getRadiantColor(a.color, a.radiant);
                  g = Ua.averageColors(g, {
                    r: 255,
                    g: 255,
                    b: 255
                  }, 0.5);
                  let h = d.size * (d.outerSize || 1);
                  let i = d.outerSides || d.sides;
                  let j = false;
                  if (i && b && (!c || i !== 4 && i !== 8)) {
                    Za.rotate(Math.PI / i);
                  }
                  Ua.drawRegularPolygon({
                    color: g,
                    sides: d.outerSides >= 0 ? d.outerSides : d.sides,
                    size: h * (1.2 + (1 + Math.sin(Ua.now / 800 * ((2 + a.radiant) / 4))) * 0.1 * a.radiant),
                    alpha: 1 - 0.7 / ((2 + a.radiant) / 3)
                  });
                  if (a.radiant > 2) {
                    if (a.radiant > 3) {
                      let b = Za.getTransform();
                      Za.rotate(Math.cos(Ua.now / 25000) * 20 * (1 + a.radiant) / 2 % (Math.PI * 2) - a.d);
                      let c = 1.5 + a.radiant / 5 + (1 + Math.sin(Ua.now / 4000 * ((1 + a.radiant) / 2))) * 0.06 * a.radiant;
                      Ua.drawStarShape({
                        size1: h * c,
                        size2: h * 0.4,
                        color: g,
                        sides: 3
                      });
                      Za.setTransform(b);
                    }
                    let b = Ua.now / 2000 * (1 + a.radiant) % (Math.PI * 12);
                    Za.rotate(b / 2 - a.d);
                    let c = (a.radiant + 2) / 10;
                    let f = h * (c * Math.cos(Ua.now / 500 + Math.PI) + 1);
                    let j = h * (c * Math.cos(Ua.now / 500) + 1);
                    i = 6;
                    let k = 2 + (d.sides >= 3 && d.sides < 6 ? 6 - d.sides : 0) / 2;
                    Ua.drawStarShape({
                      size1: f,
                      size2: f / k,
                      color: g,
                      sides: i
                    });
                    Za.rotate(-b);
                    Ua.drawStarShape({
                      size1: j,
                      size2: j / k,
                      color: g,
                      sides: i
                    });
                  }
                  Za.setTransform(f);
                }
              }
            },
            drawStarShape: function (a) {
              Za.lineJoin = Za.lineCap = "round";
              Za.lineWidth = Ua.lineWidth;
              Za.beginPath();
              for (let b = 0, c = Math.PI * 2, d = c / a.sides; b < c; b += d) {
                Za.lineTo(a.size1 * Math.sin(b), -a.size1 * Math.cos(b));
                Za.lineTo(a.size2 * Math.sin(b + d / 2), -a.size2 * Math.cos(b + d / 2));
              }
              Za.lineTo(0, -a.size1);
              Ua.setFillStroke(a.color, a.alpha);
              Za.fill();
              Za.stroke();
              Za.closePath();
            },
            barrelData: {
              0: [{
                points: [[[-0.5, 0], [-0.5, 1], [0.5, 1], [0.5, 0]]]
              }],
              1: [{
                points: [[[-0.25, 0], [-0.25, 0.75], [-0.5, 1], [0.5, 1], [0.25, 0.75], [0.25, 0]], [[0.25, 0.75], [-0.25, 0.75]]]
              }],
              2: [{
                points: [[[-0.25, 0], [-0.5, 1], [0.5, 1], [0.25, 0]]]
              }],
              3: [{
                points: [[[-0.25, 0], [-0.25, 0.667], [-0.5, 0.833], [-0.5, 1], [0.5, 1], [0.5, 0.833], [0.25, 0.667], [0.25, 0]], [[0.25, 0.667], [-0.25, 0.667]], [[0.5, 0.833], [-0.5, 0.833]]]
              }],
              4: [{
                points: [[[-0.375, 0.667], [-0.375, 0.833], [0.375, 0.833], [0.375, 0.667]], [[-0.5, 0.833], [-0.5, 1], [0.5, 1], [0.5, 0.833]], [[-0.5, 0], [-0.5, 0.667], [0.5, 0.667], [0.5, 0]]]
              }],
              5: [{
                points: [[[-0.27, 0.667], [-0.5, 0.833], [0.5, 0.833], [0.27, 0.667]], [[-0.5, 0.833], [-0.5, 1], [0.5, 1], [0.5, 0.833]], [[-0.5, 0], [-0.5, 0.667], [0.5, 0.667], [0.5, 0]]]
              }],
              6: [{
                points: [[[-0.375, 0.667], [-0.375, 0.833], [0.375, 0.833], [0.375, 0.667]], [[-0.5, 0.833], [-0.25, 1], [0.25, 1], [0.5, 0.833]], [[-0.25, 0], [-0.5, 0.667], [0.5, 0.667], [0.25, 0]]]
              }],
              7: [{
                points: [[[-0.375, 0.667], [-0.375, 0.833], [0.375, 0.833], [0.375, 0.667]], [[-0.25, 0.833], [-0.5, 1], [0.5, 1], [0.25, 0.833]], [[-0.5, 0], [-0.25, 0.667], [0.25, 0.667], [0.5, 0]]]
              }],
              8: [{
                points: [[[-0.375, 0.667], [-0.375, 0.833], [0.375, 0.833], [0.375, 0.667]], [[-0.25, 0.833], [-0.5, 1], [0.5, 1], [0.25, 0.833]], [[-0.25, 0], [-0.5, 0.667], [0.5, 0.667], [0.25, 0]]]
              }],
              9: []
            },
            drawBarrel: function (a) {
              Za.lineJoin = Za.lineCap = "round";
              Za.lineWidth = Ua.lineWidth;
              let b = Za.getTransform();
              Za.rotate(a.d);
              Za.translate(a.x, a.y);
              if (a.v >= 0) {
                let b = a.v < 1 ? a.v : a.v < 2 ? 2 - a.v : 0;
                if (b > 0) {
                  Za.scale(1, 1 - b * 0.15);
                }
              }
              let c = a.visualType >= 0 ? a.visualType : a.type;
              let d = Ua.barrelData[c] || [];
              if (a.customBarrel) {
                d = a.customBarrel;
              }
              for (let b = 0, c = d.length; b < c; b++) {
                let c = a.color;
                if (a.flashColor && Ua.flash) {
                  c = a.flashColor;
                }
                let f = d[b];
                let g = Ua.getColor(Ua.barrelColor, c, a.colorAverage, a.tankColor);
                if (a.highlight) {
                  g = Ua.averageColors(g, {
                    r: 255,
                    g: 255,
                    b: 0
                  }, 0.2 + (1 + Math.sin(Ua.now / 300)) * 0.1);
                }
                Ua.setFillStroke(g, a.highlight === 2 ? 0.5 : 1, 1);
                Za.beginPath();
                for (let b = 0, c = f.points.length; b < c; b++) {
                  let c = f.points[b];
                  Za.moveTo(c[0][0] * a.w, c[0][1] * a.h);
                  for (let b = 1, d = c.length; b < d; b++) {
                    Za.lineTo(c[b][0] * a.w, c[b][1] * a.h);
                  }
                  Za.lineTo(c[0][0] * a.w, c[0][1] * a.h);
                }
                Za.fill("evenodd");
                Za.stroke();
                Za.closePath();
              }
              Za.setTransform(b);
            },
            updateTank: function (a, b, c) {
              if (a.fadeTime < 1) {
                a.fadeTime -= c * 0.006;
                if (a.fadeTime <= 0) {
                  a.fadeTime = 0;
                  let b = la.tanks.indexOf(a);
                  if (b >= 0) {
                    la.tanks.splice(b, 1);
                    return;
                  }
                }
              }
              if (a.team === 0 || a.team > 8) {
                if (a === la.me || a.team && a.team === la.me.team) {
                  a.color = Ua.teamColors[1];
                } else {
                  a.color = Ua.teamColors[0];
                }
              }
              a.x = Ua.slide(a.ox, a.nx, Ja.lerp);
              a.y = Ua.slide(a.oy, a.ny, Ja.lerp);
              a.size = o.average(a.size, a._size, 15);
              if (a._d) {
                let c = a._d[1].length;
                if (a._d[2]) {
                  a._d[0] = 0;
                } else if (a._d[0] < c) {
                  a._d[0] += b;
                }
                let d = Math.floor(a._d[0]);
                if (d > c - 1) {
                  d = a._d[0] = c - 1;
                }
                a.d = o.averageAngle(a.d, a._d[1][d], 0.75);
              }
              a.passiveFade = o.average(a.passiveFade, a.passive ? 1 : 0, 2);
              a.damageFlash = o.average(a.damageFlash, a._damageFlash, 15);
              for (let d = a._turrets.length - 1; d >= 0; d--) {
                let b = a._turrets[d].turret;
                let c = {};
                if (b.id >= 0 && a.turretData) {
                  let d = a.turretData[b.id];
                  if (d) {
                    c = d;
                  } else if (b.angle >= 0 || c.angle <= 0) {
                    c = a.turretData[b.id] = {
                      d: b.angle + a.d
                    };
                  }
                  c.d = o.averageAngle(c.d || c._d, c._d >= 0 || c._d <= 0 ? c._d : b.angle + a.d, 3);
                }
              }
              if (a._barrels && a._barrels[0]) {
                for (let c = 0, d = a._barrels.length; c < d; c++) {
                  let d = a._barrels[c].barrel;
                  let f = 2 / d.reload * b;
                  if (d.v > 1) {
                    d.v -= b * 0.2;
                    if (d.v < 1) {
                      d.v = 1;
                    }
                  } else if (d.v > 0) {
                    d.v -= f * 0.05;
                    if (d.v < 0) {
                      d.v = 0;
                    }
                  }
                }
              }
            },
            updateBullet: function (a, b) {
              if (a.fadeTime < 1) {
                a.fadeTime -= b * 0.006;
                if (a.fadeTime <= 0) {
                  a.fadeTime = 0;
                  let b = la.bullets.indexOf(a);
                  if (b >= 0) {
                    la.bullets.splice(b, 1);
                    return;
                  }
                }
              } else if (a.fadeTime > 1) {
                a.fadeTime -= b * 0.006;
                if (a.fadeTime < 1) {
                  a.fadeTime = 1;
                }
              }
              if (a.parent) {
                a.passive = a.parent.passive;
                a.passiveFade = a.parent.passiveFade;
              }
              a.x = Ua.slide(a.ox, a.nx, Ja.lerp);
              a.y = Ua.slide(a.oy, a.ny, Ja.lerp);
              a.d = o.slideAngle(a.od, a.nd, Ja.lerp);
              a.damageFlash = o.average(a.damageFlash, a._damageFlash, 15);
              let c = a.parent;
              if (c) {
                if (c.team === 5) {
                  a.color = Ua.getTankColor(c.team, a.sides);
                } else {
                  a.color = c.color;
                }
                a.radiant = c.radiant;
                let b = c._barrels[a.barrelId];
                if (b) {
                  a.size = c.size * b.barrel.relativeSize;
                }
              }
              if (a.turrets && a.turrets[0]) {
                for (let b = 0, d = a.turrets.length; b < d; b++) {
                  let d = a.turrets[b];
                  let f = {};
                  if (d.id >= 0 && c.turretData) {
                    let b = a.turretData[d.id];
                    if (b) {
                      f = b;
                      f.d = o.averageAngle(f.d || f._d, f._d, 3);
                    }
                  }
                }
              }
            },
            updatePolygon: function (a, b) {
              if (a.fadeTime < 1) {
                a.fadeTime -= b * 0.006;
                if (a.fadeTime <= 0) {
                  a.fadeTime = 0;
                  let b = la.polygons.indexOf(a);
                  if (b >= 0) {
                    la.polygons.splice(b, 1);
                    return;
                  }
                }
              } else if (a.fadeTime > 1) {
                a.fadeTime -= b * 0.006;
                if (a.fadeTime < 1) {
                  a.fadeTime = 1;
                }
              }
              a.x = Ua.slide(a.ox, a.nx, Ja.lerp);
              a.y = Ua.slide(a.oy, a.ny, Ja.lerp);
              a.d = o.slideAngle(a.od, a.nd, Ja.lerp);
              a.color = Ua.averageColors(a.color, a._color, 0.1);
              a.size = o.average(a.size, a._size, 6);
              a.damageFlash = o.average(a.damageFlash, a._damageFlash, 15);
            },
            updateWall: function (a) {
              if (!a) {
                return;
              }
              a.x = Ua.slide(a.ox, a.nx, Ja.lerp);
              a.y = Ua.slide(a.oy, a.ny, Ja.lerp);
            },
            drawCircle: function (a) {
              Za.beginPath();
              Za.ellipse(a.x, a.y, a.size + 2.5, a.size + 2.5, 0, 0, Math.PI * 2);
              Za.fill();
              Za.closePath();
              if (a.fillOnly) {
                return;
              }
              Za.beginPath();
              Za.ellipse(a.x, a.y, a.size, a.size, 0, 0, Math.PI * 2);
              Za.stroke();
              Za.closePath();
            },
            drawWormhole: function (a) {
              a.size = o.average(a.size, a._size, 5);
              Za.lineJoin = Za.lineCap = "round";
              Za.lineWidth = Ua.lineWidth;
              let b = Za.getTransform();
              Za.translate(a.x, a.y);
              let c = Ua.now / 1000;
              let d;
              let f = Ua.averageColors(Ua.radiantColor, {
                r: 0,
                g: 0,
                b: 0
              }, 0.15);
              switch (a.type) {
                case 0:
                  for (let b = 0, c = Ua.round(Ua.particles * 0.4); b < c; b++) {
                    let b = Math.random() * 2 * Math.PI;
                    let c = Math.cos(b);
                    let d = Math.sin(b);
                    let f = (30 + Math.random() * 20) * a.size / (a.ruptured ? 60 : 75);
                    let g = a.size - f;
                    let h = a.x + c * g;
                    let i = a.y + d * g;
                    let j = 2 + Math.random() * (1 + a.ruptured * 2);
                    Ua.particlesUnder.push(Ua.createParticle({
                      ox: h,
                      oy: i,
                      nx: h + c * j * 75,
                      ny: i + d * j * 75,
                      size: f,
                      d: 1 / 75,
                      fade: 10,
                      color: a.color || {
                        r: 255,
                        g: 255,
                        b: 255
                      },
                      radiant: a.radiant
                    }));
                  }
                  c *= 2 / 3;
                  c = c - Math.floor(c);
                  f = a.radiant ? Ua.averageColors(f, {
                    r: 255,
                    g: 255,
                    b: 255
                  }, 0.75) : a.color || {
                    r: 255,
                    g: 255,
                    b: 255
                  };
                  for (let b = 1; b >= 0; b--) {
                    let d = (b + c) / 2;
                    Ua.setFillStroke(f, (1 - d) / 7);
                    Ua.drawCircle({
                      x: 0,
                      y: 0,
                      size: a.size * (1 + d * 2.5)
                    });
                  }
                  d = (2 - (a.fadeTime + 1 || 2)) * 255;
                  c = Ua.now;
                  if (a.ruptured) {
                    let b = Za.getTransform();
                    Za.rotate(c / 5000 % (Math.PI * 2));
                    Ua.drawStarShape({
                      size1: a.size * 0.4,
                      size2: a.size * 5,
                      color: f,
                      sides: 3
                    });
                    Za.setTransform(b);
                    let d = Ua.now / 500 % (Math.PI * 12);
                    Za.rotate(d / 2);
                    let g = a.size * 1.5 * (Math.cos(Ua.now / 500 + Math.PI) / 2 + 1);
                    let h = a.size * 1.5 * (Math.cos(Ua.now / 500) / 2 + 1);
                    Ua.drawStarShape({
                      size1: g,
                      size2: g / 2,
                      color: f,
                      sides: 6
                    });
                    Za.rotate(-d);
                    Ua.drawStarShape({
                      size1: h,
                      size2: h / 2,
                      color: f,
                      sides: 6
                    });
                    Za.setTransform(b);
                  }
                  Ua.setFillStroke(a.radiant ? Ua.averageColors(Ua.averageColors(Ua.radiantColor, {
                    r: 0,
                    g: 0,
                    b: 0
                  }, 0.25), f, d / 255) : {
                    r: d,
                    g: d,
                    b: d
                  });
                  Ua.drawCircle({
                    x: 0,
                    y: 0,
                    size: a.size
                  });
                  if (a.ruptured) {
                    let b = Za.getTransform();
                    Za.rotate(Ua.now / 2000 % (Math.PI * 2));
                    for (let b = 0; b < 6; b++) {
                      Za.rotate(Math.PI / 3);
                      Za.beginPath();
                      Za.moveTo(-a.size / 4, 0);
                      Za.lineTo(0, a.size * 1.5);
                      Za.lineTo(a.size / 4, 0);
                      Za.stroke();
                      Za.closePath();
                    }
                    Za.rotate(-(Ua.now / 1000) % (Math.PI * 2));
                    for (let b = 0; b < 8; b++) {
                      Za.rotate(Math.PI / 4);
                      Za.beginPath();
                      Za.moveTo(-a.size / 4, 0);
                      Za.lineTo(0, a.size * 1.3);
                      Za.lineTo(a.size / 4, 0);
                      Za.stroke();
                      Za.closePath();
                    }
                    Za.setTransform(b);
                    Ua.drawCircle({
                      x: 0,
                      y: 0,
                      size: a.size
                    });
                    Za.rotate(Ua.now / 2000 % (Math.PI * 2));
                    for (let b = 0; b < 6; b++) {
                      Za.rotate(Math.PI / 3);
                      Za.beginPath();
                      Za.moveTo(-a.size / 4 + 4.5, 0);
                      Za.lineTo(0, a.size * 1.5 - 5);
                      Za.lineTo(a.size / 4 - 4.5, 0);
                      Za.fill();
                      Za.closePath();
                    }
                    Za.rotate(-(Ua.now / 1000) % (Math.PI * 2));
                    for (let b = 0; b < 8; b++) {
                      Za.rotate(Math.PI / 4);
                      Za.beginPath();
                      Za.moveTo(-a.size / 4 + 3, 0);
                      Za.lineTo(0, a.size * 1.3 - 4);
                      Za.lineTo(a.size / 4 - 3, 0);
                      Za.fill();
                      Za.closePath();
                    }
                  }
                  break;
                case 1:
                  for (let b = 0, c = Ua.round(Ua.particles * 0.7); b < c; b++) {
                    let b = Math.random() * 2 * Math.PI;
                    let c = Math.cos(b);
                    let d = Math.sin(b);
                    let f = (30 + Math.random() * (a.ruptured ? 30 : 10)) * a.size / (a.ruptured ? 105 : 125);
                    let g = a.size - f;
                    let h = (a.ruptured ? 2 : 1) + Math.random() * (1 + a.ruptured * 2);
                  }
                  let b = Ua.averageColors(Ua.radiantColor, {
                    r: 255,
                    g: 255,
                    b: 255
                  }, 0.5);
                  if (a.ruptured) {
                    let d = Za.getTransform();
                    c = Ua.now;
                    Za.rotate(c / 5000 % (Math.PI * 2));
                    Ua.drawStarShape({
                      size1: a.size * 0.4,
                      size2: a.size * 5,
                      color: b,
                      sides: 3
                    });
                    Za.setTransform(d);
                    let f = Ua.now / 500 % (Math.PI * 12);
                    Za.rotate(f / 2);
                    let g = a.size * 1.5 * (Math.cos(Ua.now / 500 + Math.PI) / 2 + 1);
                    let h = a.size * 1.5 * (Math.cos(Ua.now / 500) / 2 + 1);
                    Ua.drawStarShape({
                      size1: g,
                      size2: g / 2,
                      color: b,
                      sides: 6
                    });
                    Za.rotate(-f);
                    Ua.drawStarShape({
                      size1: h,
                      size2: h / 2,
                      color: b,
                      sides: 6
                    });
                    Za.setTransform(d);
                  }
                  c = Ua.now / 1000;
                  Za.rotate(c / 4 % (Math.PI * 2));
                  c = c - Math.floor(c);
                  for (let d = 1; d >= 0; d--) {
                    let f = (d + c) / 2;
                    Ua.setFillStroke(b, (1 - f) / 5);
                    Ua.drawCircle({
                      x: 0,
                      y: 0,
                      size: a.size * (1 + f * 2.5)
                    });
                  }
                  b = Ua.averageColors(b, {
                    r: 0,
                    g: 0,
                    b: 0
                  }, a.fadeTime);
                  Ua.drawStarShape({
                    color: Ua.averageColors(Ua.radiantColor, b, 0.15000000000000002),
                    size1: a.size,
                    size2: a.size * 1.1,
                    sides: 12
                  });
                  if (a.ruptured) {
                    Ua.setFillStroke(Ua.averageColors(Ua.radiantColor, b, 1 + c * 0.225));
                    let d = Za.getTransform();
                    Za.rotate(Ua.now / 2000 % (Math.PI * 2));
                    for (let b = 0; b < 6; b++) {
                      Za.rotate(Math.PI / 3);
                      Za.beginPath();
                      Za.moveTo(-a.size / 4, 0);
                      Za.lineTo(0, a.size * 1.5);
                      Za.lineTo(a.size / 4, 0);
                      Za.stroke();
                      Za.closePath();
                    }
                    Za.rotate(-(Ua.now / 1000) % (Math.PI * 2));
                    for (let b = 0; b < 8; b++) {
                      Za.rotate(Math.PI / 4);
                      Za.beginPath();
                      Za.moveTo(-a.size / 4, 0);
                      Za.lineTo(0, a.size * 1.3);
                      Za.lineTo(a.size / 4, 0);
                      Za.stroke();
                      Za.closePath();
                    }
                    Za.setTransform(d);
                    Ua.drawCircle({
                      x: 0,
                      y: 0,
                      size: a.size - Ua.lineWidth * 0.5,
                      fillOnly: true
                    });
                    Za.rotate(Ua.now / 2000 % (Math.PI * 2));
                    for (let b = 0; b < 6; b++) {
                      Za.rotate(Math.PI / 3);
                      Za.beginPath();
                      Za.moveTo(-a.size / 4 + 4.5, 0);
                      Za.lineTo(0, a.size * 1.5 - 5);
                      Za.lineTo(a.size / 4 - 4.5, 0);
                      Za.fill();
                      Za.closePath();
                    }
                    Za.rotate(-(Ua.now / 1000) % (Math.PI * 2));
                    for (let b = 0; b < 8; b++) {
                      Za.rotate(Math.PI / 4);
                      Za.beginPath();
                      Za.moveTo(-a.size / 4 + 3, 0);
                      Za.lineTo(0, a.size * 1.3 - 4);
                      Za.lineTo(a.size / 4 - 3, 0);
                      Za.fill();
                      Za.closePath();
                    }
                  }
                  for (let d = 4; d >= 0; d--) {
                    let f = (d + c) / 4;
                    Ua.setFillStroke(Ua.averageColors(Ua.radiantColor, b, f * (a.ruptured ? 0.3 : 0.9) + (a.ruptured ? 0.7 : 0.1)));
                    Ua.drawCircle({
                      x: 0,
                      y: 0,
                      size: a.size * (f < 1 ? f : 1)
                    });
                  }
                  break;
                case 2:
                  let g = Ua.now / 2500;
                  let h = a.size * 1.2;
                  let i = [Math.sin(g), Math.cos(g)];
                  let j = i[0] * h;
                  let k = i[1] * h;
                  for (let b = 0, c = Ua.round(Ua.particles * 0.3 * a.size / 100); b < c; b++) {
                    let b = Math.random() * 2 * Math.PI;
                    let c = Math.sin(b);
                    let d = Math.cos(b);
                    let f = Math.random();
                    let g = Math.random() * 2 * Math.PI;
                    let h = Math.sin(g);
                    let i = Math.cos(g);
                    f = (1 - f * f) * (a.size - 5);
                    let j = a.x + c * f;
                    let k = a.y + d * f;
                    Ua.particlesOver.push(Ua.createParticle({
                      ox: j,
                      oy: k,
                      nx: j + h * 15,
                      ny: k + i * 15,
                      size: 5 + Math.random() * 3,
                      d: 1 / 40,
                      fade: 20,
                      color: a.color || {
                        r: 0,
                        g: 0,
                        b: 0
                      },
                      radiant: a.cRadiant || 0,
                      maxAlpha: 0.3
                    }));
                  }
                  let l = Ua.getRadiantColor(a.color, a.cRadiant);
                  Ua.setFillStroke(l);
                  Za.lineCap = Za.lineJoin = "round";
                  Za.lineWidth = 5;
                  Za.beginPath();
                  Za.moveTo(j, -k);
                  Za.lineTo(-k, -j);
                  Za.lineTo(-j, k);
                  Za.lineTo(k, j);
                  Za.lineTo(j, -k);
                  Za.fill();
                  Za.stroke();
                  Za.closePath();
                  h = (1.8 + Math.sin(Ua.now / 750) * 0.4) * h;
                  Ua.setFillStroke(l, 0.4);
                  j = i[0] * h;
                  k = i[1] * h;
                  Za.beginPath();
                  Za.moveTo(j, -k);
                  Za.lineTo(-k, -j);
                  Za.lineTo(-j, k);
                  Za.lineTo(k, j);
                  Za.lineTo(j, -k);
                  Za.fill();
                  Za.closePath();
                  h += Math.SQRT2 * 5 * 0.5;
                  j = i[0] * h;
                  k = i[1] * h;
                  Ua.setFillStroke(l, 0.7);
                  Za.beginPath();
                  Za.moveTo(j, -k);
                  Za.lineTo(-k, -j);
                  Za.lineTo(-j, k);
                  Za.lineTo(k, j);
                  Za.lineTo(j, -k);
                  Za.stroke();
                  Za.closePath();
                  break;
              }
              Za.setTransform(b);
            },
            drawElement: function (a, b, c) {
              let d = a.color;
              if (a.flashColor && Ua.flash) {
                d = a.flashColor;
              }
              d = Ua.getColor(c, d, a.colorAverage, c);
              if ("sides" in a) {
                let c = a.d || 0;
                let f = Math.sin(c);
                let g = Math.cos(c);
                let h = a.x || 0;
                let i = a.y || 0;
                if (a.rotationSpeed) {
                  c += Math.PI * (Ua.now / 500 * a.rotationSpeed % 2);
                }
                if (a.fixRotation) {
                  c -= b.d;
                }
                if (a.sides >= 0) {
                  Ua.drawRegularPolygon({
                    sides: a.sides || 0,
                    size: b.size * a.size,
                    color: d,
                    d: c + ((a.sides !== 8 && a.sides !== 4 && a.sides !== 0) ^ a.reflect ? Math.PI / a.sides : 0),
                    x: b.size * (h * g - i * f),
                    y: b.size * (i * g + h * f),
                    alpha: "alpha" in a ? a.alpha || 0 : 1,
                    noStroke: a.noStroke,
                    noFill: a.noFill
                  });
                } else if (a.sides < 0) {
                  Ua.drawStarShape({
                    sides: -a.sides || 0,
                    size1: b.size * a.size * 0.4,
                    size2: b.size * a.size,
                    color: d,
                    d: c + ((a.sides !== 8 && a.sides !== 4 && a.sides !== 0) ^ a.reflect ? Math.PI / a.sides : 0),
                    x: b.size * (h * g - i * f),
                    y: b.size * (i * g + h * f),
                    alpha: "alpha" in a ? a.alpha || 0 : 1,
                    noStroke: a.noStroke,
                    noFill: a.noFill
                  });
                }
              } else if ("paths" in a) {
                Ua.setFillStroke(d);
                Za.beginPath();
                for (let c = 0, d = a.paths.length; c < d; c++) {
                  let d = a.paths[c];
                  let f = a.d || 0;
                  let g = Math.sin(f);
                  let h = Math.cos(f);
                  let i = a.x || 0;
                  let j = a.y || 0;
                  let k = [d[0][0] + i, d[0][1] + j];
                  k = [k[0] * h - k[1] * g, k[1] * h + k[0] * g];
                  Za.moveTo(b.size * k[0], b.size * k[1]);
                  for (let a = 1, c = d.length; a < c; a++) {
                    let c = [d[a][0] + i, d[a][1] + j];
                    Za.lineTo(b.size * (c[0] * h - c[1] * g), b.size * (c[1] * h + c[0] * g));
                  }
                  Za.lineTo(b.size * k[0], b.size * k[1]);
                }
                Za.fill();
                Za.stroke();
                Za.closePath();
              }
            },
            getAuraColor: function (a, b) {
              let c = a.color;
              if (a.flashColor && Ua.flash) {
                c = a.flashColor;
              }
              c = Ua.getColor(b, c, a.colorAverage, b);
              return c;
            },
            drawTurret: function (a, b) {
              let c = {};
              if (a.id >= 0 && b.turretData) {
                c = b.turretData[a.id] || {};
              }
              let d = c.d >= 0 || c.d <= 0 ? c.d : a.angle + b.d;
              let f = ((b.isTurret ? -b.tankR : -b.d) || 0) + d;
              Ua.drawTank({
                x: a.x * b.size,
                y: -a.y * b.size,
                d: f,
                size: a.size * b.size * 0.5,
                color: Ua.barrelColor,
                radiant: 0,
                sides: a.sides || 0,
                isTurret: true,
                tankR: b.isTurret ? d : d,
                barrels: a.sectionWeapon ? a.sectionWeapon.barrels : a.barrels || [],
                turrets: a.sectionBody ? a.sectionBody.turrets : [],
                highlight: a === ha ? 1 : 0,
                turretData: b.turretData
              });
            },
            drawAura: function (a, b, c) {
              if (a.radiant > 0) {
                let d = !("fadeTime" in a);
                let f = d ? a.alpha || 0 : a.fadeTime < 1 ? a.fadeTime : 2 - a.fadeTime;
                let g = a.outerSides || a.sides;
                let h = d ? 1 : a.radiant < 3 ? a.radiant : 3;
                for (let i = 0; i < h; i++) {
                  let j = i % 2 === 0 ? c : 1 - c;
                  Ua.darknessPolygon({
                    x: a.x,
                    y: a.y,
                    size: (a.size + (d ? 10 : 100)) * (1 + i * 0.3 + j * 0.1) * (1 + h * 0.25),
                    sides: g,
                    d: a.d,
                    alpha: d ? a.alpha * 0.1 : f * 0.05 * (1 - i / 5) * (1 + h * 1.5)
                  }, b);
                }
              }
            },
            drawTank: function (a, b, c, d) {
              if (a.invisible) {
                return;
              }
              Ua.drawTankRaw(a, b, c, d, a.visualElements, a.weaponVisualElements, a.color, a.radiant, a.damageFlash, a.invincible, a.highlight, a.isTurret, a.x, a.y, a.d);
            },
            drawTankRaw: function (a, b, c, d, f, g, h, i, j, k, l, m, n, o, p) {
              let q = f || [];
              if (g) {
                q = q.concat(g);
              }
              let r = Za.getTransform();
              h = Ua.getRadiantColor(h, i);
              if (a) {
                a.renderColor = h;
              }
              if (a.damageFlash > 0.05) {
                h = Ua.lighten(h, j * (60 + (Math.random() * 2 - 1) * 5));
              }
              if (k) {
                h = Ua.averageColors(h, {
                  r: 255,
                  g: 255,
                  b: 255
                }, (1 + Math.sin(Ua.now / 25)) * 0.1);
              }
              if (l) {
                h = Ua.averageColors(h, {
                  r: 255,
                  g: 255,
                  b: 0
                }, 0.2 + (1 + Math.sin(Ua.now / 300)) * 0.1);
                if (l === 2) {
                  Za.globalAlpha = 0.5;
                }
              }
              if (m) {
                Za.translate(n, o);
                Za.rotate(p);
              } else if (!l) {
                Za.translate(n, o);
                Za.rotate(p);
                Ua.scaleFade(a.fadeTime);
              }
              if (a.outerSize && a.outerSides >= 0 && a.sides !== 1) {
                let b = 0;
                if (a.outerSides && a.outerSides !== 8 && a.outerSides !== 4 && a.outerSides !== 0) {
                  b = Math.PI / a.outerSides;
                }
                Ua.drawRegularPolygon({
                  sides: a.outerSides,
                  size: a.outerSize * a.size,
                  color: Ua.spikeColor,
                  d: b
                });
              }
              for (let r = 0, s = q.length; r < s; r++) {
                let b = q[r];
                if (b.renderUnderBarrels) {
                  Ua.drawElement(b, a, h);
                }
              }
              if (a.barrels && a.barrels[0]) {
                for (let c = 0, d = a.barrels.length; c < d; c++) {
                  let d = a.barrels[c];
                  Ua.drawBarrel({
                    type: d.type,
                    visualType: d.visualType,
                    x: -d.x * a.size,
                    y: -d.y * a.size,
                    d: d.d,
                    w: d.width * a.size * 2,
                    h: d.height * a.size * 2,
                    v: d.v,
                    highlight: l ? l : d === b ? 1 : 0,
                    tankColor: h,
                    color: d.color,
                    colorAverage: d.colorAverage,
                    flashColor: d.flashColor,
                    customBarrel: d.customBarrel
                  });
                }
              }
              for (let r = 0, s = q.length; r < s; r++) {
                let b = q[r];
                if (b.renderWithBarrels) {
                  Ua.drawElement(b, a, h);
                }
              }
              let s = Ua.drawTurret;
              if (true) {
                if (a.weaponTurrets && a.weaponTurrets[0]) {
                  for (let b = 0, c = a.weaponTurrets.length; b < c; b++) {
                    let c = a.weaponTurrets[b];
                    s(c, a);
                  }
                }
              }
              if (a.sides >= 0) {
                Ua.drawRegularPolygon({
                  sides: a.sides,
                  size: a.size,
                  color: h,
                  d: a.sides !== 8 && a.sides !== 4 && a.sides !== 0 ? Math.PI / a.sides : 0
                });
              }
              for (let r = 0, s = q.length; r < s; r++) {
                let b = q[r];
                if (!b.renderWithBarrels && !b.renderUnderBarrels) {
                  Ua.drawElement(b, a, h);
                }
              }
              if (true) {
                if (a.turrets && a.turrets[0]) {
                  for (let b = 0, c = a.turrets.length; b < c; b++) {
                    let c = a.turrets[b];
                    s(c, a);
                  }
                }
                if (a.auras && a.auras[0]) {
                  for (let b = 0, c = a.auras.length; b < c; b++) {
                    let c = a.auras[b];
                    if (!c.hideBase) {
                      let b = c.size * a.size;
                      let f = (c.rotate ? 0 : -p) + (c.d || 0) + (c.rotationSpeed ? Math.PI * (Ua.now / 500 * c.rotationSpeed % 2) : 0);
                      let g = Ua.getAuraColor(c, h);
                      let i = Ua.barrelColor;
                      let j = Ua.averageColors(g, Ua.spikeColor, a.passiveFade);
                      if (c === d) {
                        i = Ua.averageColors(i, {
                          r: 255,
                          g: 255,
                          b: 0
                        }, 0.2 + (1 + Math.sin(Ua.now / 300)) * 0.1);
                        j = Ua.averageColors(j, {
                          r: 255,
                          g: 255,
                          b: 0
                        }, 0.2 + (1 + Math.sin(Ua.now / 300)) * 0.1);
                      }
                      Ua.drawRegularPolygon({
                        sides: c.sides,
                        size: b,
                        color: i,
                        d: f,
                        x: c.x * a.size,
                        y: -c.y * a.size
                      });
                      Ua.drawRegularPolygon({
                        sides: c.innerSides,
                        size: c.innerSize * b,
                        color: j,
                        d: f,
                        x: c.x * a.size,
                        y: -c.y * a.size
                      });
                    }
                  }
                }
              }
              if (a.weaponVisualElements) {
                for (let b = 0, c = a.weaponVisualElements.length; b < c; b++) {
                  let c = a.weaponVisualElements[b];
                  if (!c.renderWithBarrels) {
                    Ua.drawElement(c, a, h);
                  }
                }
              }
              if (true) {
                if (b) {
                  let c = b;
                  Ua.drawBarrel({
                    type: c.type,
                    visualType: c.visualType,
                    x: -c.x * a.size,
                    y: -c.y * a.size,
                    d: c.d,
                    w: c.width * a.size * 2,
                    h: c.height * a.size * 2,
                    v: c.v,
                    highlight: 2,
                    tankColor: h,
                    color: c.color,
                    colorAverage: c.colorAverage,
                    flashColor: c.flashColor,
                    customBarrel: c.customBarrel
                  });
                }
                if (c) {
                  let b = c;
                  let d = {};
                  if (b.id >= 0 && a.turretData) {
                    d = a.turretData[b.id] || {};
                  }
                  Ua.drawTank({
                    x: b.x * a.size,
                    y: -b.y * a.size,
                    d: -p + (d.d || 0),
                    size: b.size * a.size * 0.5,
                    color: Ua.barrelColor,
                    radiant: 0,
                    sides: b.sides || 0,
                    isTurret: true,
                    barrels: b.barrels,
                    highlight: 2
                  });
                }
                if (d && !d.hideBase) {
                  let b = d;
                  let c = b.size * a.size;
                  let f = (b.rotate ? 0 : -p) + (b.d || 0) + (b.rotationSpeed ? Math.PI * (Ua.now / 500 * b.rotationSpeed % 2) : 0);
                  let g = Ua.getAuraColor(b, h);
                  let i = Ua.barrelColor;
                  let j = Ua.averageColors(g, Ua.spikeColor, a.passiveFade);
                  i = Ua.averageColors(i, {
                    r: 255,
                    g: 255,
                    b: 0
                  }, 0.2 + (1 + Math.sin(Ua.now / 300)) * 0.1);
                  j = Ua.averageColors(j, {
                    r: 255,
                    g: 255,
                    b: 0
                  }, 0.2 + (1 + Math.sin(Ua.now / 300)) * 0.1);
                  Ua.drawRegularPolygon({
                    sides: b.sides,
                    size: c,
                    color: i,
                    d: f,
                    x: b.x * a.size,
                    y: -b.y * a.size,
                    alpha: 0.5
                  });
                  Ua.drawRegularPolygon({
                    sides: b.innerSides,
                    size: b.innerSize * c,
                    color: j,
                    d: f,
                    x: b.x * a.size,
                    y: -b.y * a.size,
                    alpha: 0.5
                  });
                }
              }
              Za.setTransform(r);
              if (Za.globalAlpha < 1) {
                Za.globalAlpha = 1;
              }
            },
            drawAuras: function (a, b) {
              if (a.invisible) {
                return;
              }
              let c = Za.getTransform();
              let d = Math.sin(a.d);
              let f = Math.cos(a.d);
              Ua.scaleFade(a.fadeTime, false);
              if (a.auras && a.auras[0]) {
                for (let c = 0, g = a.auras.length; c < g; c++) {
                  let g = a.auras[c];
                  let h = Ua.getAuraColor(g, a.renderColor);
                  let i = a.x + a.size * (g.x * f + g.y * d);
                  let j = a.y + a.size * (g.x * d - g.y * f);
                  let k = g.auraSize * a.size;
                  if (!a.passive) {
                    let a = Ua.round(Ua.particles * k * 0.003) * (g.particles >= 0 ? g.particles : 1);
                    for (let b = 0; b < a; b++) {
                      let a = Math.random() * 2 * Math.PI;
                      let b = Math.sin(a);
                      let c = Math.cos(a);
                      let d = Math.random();
                      let f = Math.random() * 2 * Math.PI;
                      let g = Math.sin(f);
                      let l = Math.cos(f);
                      d = (1 - d * d) * (k - 5);
                      let m = i + b * d;
                      let n = j + c * d;
                      Ua.particlesOver.push(Ua.createParticle({
                        ox: m,
                        oy: n,
                        nx: m + g * 10,
                        ny: n + l * 10,
                        size: 5,
                        d: 1 / 20,
                        fade: 10,
                        color: h,
                        maxAlpha: 0.2
                      }));
                    }
                  }
                  let l = Ua.slide(g.alpha, 0.1, a.passiveFade);
                  let m = (g.rotate ? a.d : 0) + (g.d || 0) + (g.rotationSpeed ? Math.PI * (Ua.now / 500 * g.rotationSpeed % 2) : 0);
                  Ua.drawRegularPolygon({
                    sides: g.innerSides,
                    size: k,
                    color: Ua.averageColors(h, Ua.passiveColor, a.passiveFade),
                    alpha: l,
                    x: i,
                    y: j,
                    d: m,
                    strokeAlpha: l < 0.9 ? 0.1 + l : 1
                  }, 3.5);
                  if (Ua[ra] > 0 && b) {
                    let c = b * 1.5;
                    Ua.darknessPolygon({
                      x: i,
                      y: j,
                      size: k * c + 5,
                      sides: g.innerSides,
                      d: m,
                      alpha: 1 - a.passiveFade
                    }, true);
                    c *= 2;
                    Ua.darknessPolygon({
                      x: i,
                      y: j,
                      size: k * c + 5,
                      sides: g.innerSides,
                      d: m,
                      alpha: (1 - a.passiveFade) * 0.15
                    }, true);
                  }
                }
              }
              Za.setTransform(c);
            },
            slide: function (a, b, c) {
              if (a === b) {
                return a;
              }
              return a + (b - a) * c;
            },
            announcements: [],
            addAnnouncement: function (a, b) {
              let c = performance.now();
              Ua.announcements.push({
                showTime: c,
                removeTime: c + b,
                text: a
              });
            },
            healthBarWidth: 12,
            drawHealthBar: function (a) {
              if (a.invisible) {
                return;
              }
              a.health = o.average(a.health, a._health, 4);
              if (a.health <= 0.99) {
                a.healthBarFade = o.average(a.healthBarFade, 1, 5);
              } else {
                a.healthBarFade = o.average(a.healthBarFade, 0, 5);
              }
              if (a.healthBarFade > 0.02 && a.renderColor) {
                let b = a.healthBarFade;
                let c = 1 - (1 - b) * (1 - b);
                let d = z > 1 ? 1 + (z - 1) * 0.5 : z;
                let f = Ua.healthBarWidth * d;
                let g = a.x;
                let h = a.y + a.size * 1.025 + f + 5;
                let i = a.size * b;
                Za.lineWidth = f;
                Za.lineCap = "round";
                Za.strokeStyle = "rgba(0, 0, 0, " + c + ")";
                Za.beginPath();
                Za.moveTo(g - i, h);
                Za.lineTo(g + i, h);
                Za.stroke();
                Za.closePath();
                Za.lineWidth = f * 0.5;
                let j = {
                  r: a.renderColor.r < 60 ? 60 : a.renderColor.r,
                  g: a.renderColor.g < 60 ? 60 : a.renderColor.g,
                  b: a.renderColor.b < 60 ? 60 : a.renderColor.b
                };
                Za.strokeStyle = Ua.rgb(j, c * 0.2);
                Za.beginPath();
                Za.moveTo(g - i, h);
                Za.lineTo(g + i, h);
                Za.stroke();
                Za.closePath();
                Za.strokeStyle = Ua.rgb(j, c);
                Za.beginPath();
                Za.moveTo(g - i, h);
                Za.lineTo(g + i * (a.health * 2 - 1), h);
                Za.stroke();
                Za.closePath();
              }
            },
            reset: function () {
              Ua.announcements = [];
              E = 0;
              F = 1;
              la.tanks = [];
              la.me = false;
              la.polygons = [];
              la.walls = [];
              la.wormholes = {};
              la.bullets = [];
              la.bases = [];
              I[2] = false;
              Xa.reset();
              for (let a = 0; a < 8; a++) {
                Ya.statBars[a](0);
              }
              $ = [0, 0, 0, 0, 0, 0, 0, 0];
            },
            drawBullet: function (a) {
              Ua.drawTank(a);
            },
            inFOV: function (a) {
              let b = Ua.width * 0.5 * z;
              let c = Ua.height * 0.5 * z;
              let d = a.w || a.size;
              let f = a.h || a.size;
              return a.x - d < r + b && a.y - f < s + c && a.x + d > r - b && a.y + f > s - c;
            },
            wallCount: 0,
            wallType: 0,
            drawWall: function (a, b, c) {
              if (a && Ua.inFOV(a)) {
                Ua.wallCount++;
                if (c.wallType === 1 && !a.color) {
                  Ua.setFillStroke({
                    r: 166,
                    g: 167,
                    b: 174
                  });
                  Za.beginPath();
                  Za.rect(a.x - a.w + 2.5, a.y - a.h + 2.5, a.w * 2 - 5, a.h * 2 - 5);
                  Za.fill();
                  Za.closePath();
                  Za.beginPath();
                  Za.rect(a.x - a.w, a.y - a.h, a.w * 2, a.h * 2);
                  Za.stroke();
                  Za.closePath();
                } else {
                  if (a.color) {
                    Za.fillStyle = Ua.rgb(a.color, 0.25);
                  } else {
                    Za.fillStyle = Ua.rgb(Ua.wallColor, Ua.wallOpacity);
                  }
                  Za.fillRect(a.x - a.w, a.y - a.h, a.w * 2, a.h * 2);
                }
                if (Ja.debug) {
                  let c = z * 15;
                  Za.globalAlpha = Ua.hudOpacity;
                  La.drawText("(w" + b + ")", a.x, a.y + c, c * 2);
                  Za.beginPath();
                  Za.rect(a.x - a.w, a.y - a.h, a.w * 2, a.h * 2);
                  Za.strokeStyle = "rgba(255, 0, 0, 0.2)";
                  Za.lineWidth = Ua.lineWidth;
                  Za.lineJoin = Za.lineCap = "round";
                  Za.stroke();
                  Za.closePath();
                  Za.globalAlpha = 1;
                }
              }
            },
            typing: false,
            frames: [],
            getTankColor: function (a, b) {
              let c = b;
              b = S.bodies[b];
              if (b && !(b >= 0)) {
                c = b.sides;
              }
              if (a === 5) {
                if (c >= 3) {
                  return Ua.getPolygonColor(c);
                } else {
                  return {
                    r: 255,
                    g: 255,
                    b: 255
                  };
                }
              } else {
                if (Ua.teamColors[a]) {
                  return Ua.teamColors[a];
                }
                return Ua.teamColors[0];
              }
            },
            serverSelectColor: {
              r: 0,
              g: 0,
              b: 0
            },
            serverSelectSlide: {
              left: "FFA",
              right: "Connecting...",
              leftColor: [{
                r: 240,
                g: 79,
                b: 84
              }, 0],
              rightColor: [{
                r: 192,
                g: 192,
                b: 192
              }, 0],
              p: 1,
              _p: 1,
              selected: 0,
              name: "",
              data: false,
              sLeft: function () {
                let a = Ua.serverSelectSlide;
                if (a.data) {
                  let b = a.selected - 1;
                  if (b < 0) {
                    b = a.data.length - 1;
                  }
                  let c = a.data[b];
                  Ua.slideSelect(c[1], Q(c[2]), c[3], 0);
                  a.name = c[0];
                  a.selected = b;
                }
              },
              sRight: function () {
                let a = Ua.serverSelectSlide;
                if (a.data) {
                  let b = a.selected + 1;
                  if (b >= a.data.length) {
                    b = 0;
                  }
                  let c = a.data[b];
                  Ua.slideSelect(c[1], Q(c[2]), c[3], 1);
                  a.name = c[0];
                  a.selected = b;
                }
              }
            },
            slideSelect: function (a, b, c, d) {
              let f = ["left", "right"][Ua.serverSelectSlide._p];
              let g = Ua.serverSelectSlide[f];
              let h = Ua.serverSelectSlide[f + "Color"];
              f = ["left", "right"][d];
              let i = ["right", "left"][d];
              Ua.serverSelectSlide._p = d;
              Ua.serverSelectSlide.p = 1 - d;
              Ua.serverSelectSlide[i] = g;
              Ua.serverSelectSlide[i + "Color"] = h;
              Ua.serverSelectSlide[f] = a;
              Ua.serverSelectSlide[f + "Color"] = [b, c];
            },
            lastSendD: 0,
            lastSendControlPosition: 0,
            drawFrame: function () {
              let a = performance.now();
              const b = Ja.override ? true : false;
              const d = b ? Ja.override : la;
              Oa = d.ambientParticles;
              Ua.grid = d.grid;
              Ua.wallType = d.wallType;
              Ua[ra] = d[ra] || 0;
              for (let a = Oa.length - 1; a >= 0; a--) {
                let b = Oa[a];
                for (let a = 0, c = Ua.round(Ua.particles * b.amount * 0.01); a < c; a++) {
                  let a = b.size[0] + [b.size[1] - b.size[0]] * Math.random();
                  let c = b.d * 0.02 * Math.PI + b.range * 0.02 * (Math.random() - 0.5) * Math.PI;
                  let d = Math.cos(c);
                  let f = Math.sin(c);
                  let g = b.speed * 0.01;
                  let h = Ua.width * z;
                  let i = Ua.height * z;
                  let j = r + h * (Math.random() - 0.5);
                  let k = s + i * (Math.random() - 0.5);
                  Ua.particlesOver.push(Ua.createParticle({
                    ox: j,
                    oy: k,
                    nx: j + d * g * 60,
                    ny: k + f * g * 60,
                    size: a,
                    d: 1 / b.t,
                    fade: b.fade,
                    color: b.color,
                    radiant: b.radiant || 0,
                    type: 1,
                    maxAlpha: b.opacity * 0.01
                  }));
                }
              }
              la.mapSize = o.average(la.mapSize, la._mapSize, 5);
              Ua.serverSelectSlide.p = o.average(Ua.serverSelectSlide.p, Ua.serverSelectSlide._p, 5);
              let h = (-Ua.serverSelectSlide.p * 100).toFixed(0) + "%";
              if (serverSelectSlide[c].left !== h) {
                serverSelectSlide[c].left = h;
              }
              Ua.serverSelectColor = Ua.averageColors(Ua.getRadiantColor(Ua.serverSelectSlide.leftColor[0], Ua.serverSelectSlide.leftColor[1]), Ua.getRadiantColor(Ua.serverSelectSlide.rightColor[0], Ua.serverSelectSlide.rightColor[1]), Ua.serverSelectSlide.p);
              serverSelectLeft.textContent = Ua.serverSelectSlide.left;
              serverSelectRight.textContent = Ua.serverSelectSlide.right;
              let i = "" + Math.round((1 - Ua.serverSelectSlide.p) * 100 * 0.01);
              let j = "" + Math.round(Ua.serverSelectSlide.p * 100 * 0.01);
              if (serverSelectLeft[c].opacity !== i) {
                serverSelectLeft[c].opacity = i;
              }
              if (serverSelectRight[c].opacity !== j) {
                serverSelectRight[c].opacity = j;
              }
              let k = Ua.rgb(Ua.serverSelectColor);
              if (serverSelect[c].background !== k) {
                serverSelect[c].background = k;
              }
              let l = Ua.rgb(Ua.darken(Ua.serverSelectColor));
              if (serverSelectLower[c].background !== l) {
                serverSelectLower[c].background = l;
              }
              Ua.particleCount = 0;
              Ua.wallCount = 0;
              Ua.polygonCount = 0;
              Ua.imageCount = 0;
              let m = Math.max(Ua.grid.background.r, Ua.grid.background.g, Ua.grid.background.b);
              let v = m > 70 ? m - 70 : 0;
              Ua.wallOpacity = m > 12 ? m < 30 ? 1 - (m - 12) * 0.7 / 18 : 0.3 : 1;
              Ua.wallColor = {
                r: v,
                g: v,
                b: v
              };
              let B = 0;
              for (let a = 0; a < 8; a++) {
                B += $[a];
              }
              (function () {
                if (!f) {
                  I[2] = false;
                }
              })();
              if (Ya.overlay === 2) {
                Ja.override = false;
              } else {
                I[2] = false;
                if (!Ja.override && !O) {
                  if (window.__k) {
                    window.__k();
                  }
                }
                Ua.hudOpacity = 0;
                Ja.override = Ja.splash;
                E = 0;
                F = 1;
                Ja.override.update();
              }
              if (!f) {
                F = 1;
                E = 0;
              } else if (!L) {
                F = ua(false, 0, E, F);
              }
              z = o.average(z, A * 1.25 * F, 15);
              if (Ja.animations._part < Ja.animations.part) {
                Ja.animations._part = o.average(Ja.animations._part, Ja.animations.part, 5);
              } else {
                Ja.animations._part = Ja.animations.part;
              }
              if (Ja.animations._whole < Ja.animations.whole) {
                Ja.animations._whole = o.average(Ja.animations._whole, Ja.animations.whole, 5);
              } else {
                Ja.animations._whole = Ja.animations.whole;
              }
              if (Ja.animations._score < Ja.animations.score) {
                Ja.animations._score = o.average(Ja.animations._score, Ja.animations.score, 5);
              } else {
                Ja.animations._score = Ja.animations.score;
              }
              Ja.animations._tankLevelBar = o.average(Ja.animations._tankLevelBar, Ja.animations.tankLevelBar, 5);
              let C = Ua.getRadiantMultiplier(la.me.radiant);
              tankLevelDisplay.textContent = Ua.formatScore(C * Ja.animations._part) + " / " + Ua.formatScore(C * Ja.animations._whole);
              tankLevelBar[c].width = Ja.animations._tankLevelBar + "px";
              tankScoreDisplay.textContent = "Score: " + Ua.formatScore(C * Ja.animations._score);
              let D = -Ua.now + (Ua.now = a);
              Ua.flash = Ua.now % 300 < 150;
              if (Ua.now - Ua.lastRadiant > 200) {
                Ua.lastRadiant = Ua.now;
                Ua.radiantParticles = true;
              } else {
                Ua.radiantParticles = false;
              }
              o.powers = {};
              Ua.f = D / 1000 * 60;
              Ua.frames.push(Ua.now + 1000);
              let J = 0;
              while (Ua.frames[J] < Ua.now) {
                J++;
              }
              Ua.frames.splice(0, J);
              J = 0;
              while (Ja.packetSizes[J] && Ja.packetSizes[J][0] < Ua.now) {
                J++;
              }
              Ja.packetSizes.splice(0, J);
              let K = D / 20;
              K = K * 0.2;
              if (K > 2) {
                K = 2;
              }
              K = Ja.l = (Ja.l + K) / 2;
              if (Ja.lerp < 1) {
                Ja.lerp += K;
              } else {
                Ja.lerp += K * (1.2 - Ja.lerp) / 0.19999999999999996;
                if (Ja.lerp > 1.2) {
                  Ja.lerp = 1.2;
                }
              }
              let M = {};
              let N = D / 20;
              for (let a = la.tanks.length - 1; a >= 0; a--) {
                let b = la.tanks[a];
                M[b.id] = b;
                Ua.updateTank(b, N, D);
              }
              if (la.me && la === d) {
                x = d.me.x;
                y = d.me.y;
              }
              if (Ua.staticCamera) {
                t = x;
                u = y;
              } else {
                p = p * 0.5 + (x - t) / 15;
                q = q * 0.5 + (y - u) / 15;
                t += p * Ua.f;
                u += q * Ua.f;
              }
              for (let a = la.bullets.length - 1; a >= 0; a--) {
                Ua.updateBullet(la.bullets[a], D);
              }
              for (let a = la.walls.length - 1; a >= 0; a--) {
                Ua.updateWall(la.walls[a]);
              }
              let P = {};
              for (let a = la.polygons.length - 1; a >= 0; a--) {
                let b = la.polygons[a];
                P[b.id] = b;
                Ua.updatePolygon(b, D);
              }
              if (I[0] && I[-1] || I[1]) {
                I[-1]++;
              }
              let Q = false;
              let R = o.mouse.screenX / window.innerWidth * Ua.width;
              let T = o.mouse.screenY / window.innerHeight * Ua.height;
              if (la.me && !b) {
                let a = la.me.weapon;
                if (a in S.weaponUpgradeMap && (Ua.now - Ya.weaponUpgradeTimer > 1000 || a !== Ya.lastWeapon)) {
                  let b = S.weaponUpgradeMap[a];
                  if (b && la.me.level >= b.level && b.upgrades[0]) {
                    if (Ya.currentWeaponUpgrades) {
                      if (Ya.currentWeaponUpgrades.label !== a) {
                        Ya.currentWeaponUpgrades.remove();
                        Ya.createWeaponUpgrades(b.upgrades, a);
                      }
                    } else {
                      Ya.createWeaponUpgrades(b.upgrades, a);
                    }
                  } else if (Ya.currentWeaponUpgrades) {
                    Ya.currentWeaponUpgrades.remove();
                  }
                } else if (Ya.currentWeaponUpgrades) {
                  Ya.currentWeaponUpgrades.remove();
                }
                let b = la.me.body;
                if (b in S.bodyUpgradeMap && (Ua.now - Ya.bodyUpgradeTimer > 1000 || b !== Ya.lastBody)) {
                  let a = S.bodyUpgradeMap[b];
                  if (a && la.me.level >= a.level && a.upgrades[0]) {
                    if (Ya.currentBodyUpgrades) {
                      if (Ya.currentBodyUpgrades.label !== b) {
                        Ya.currentBodyUpgrades.remove();
                        Ya.createBodyUpgrades(a.upgrades, b);
                      }
                    } else {
                      Ya.createBodyUpgrades(a.upgrades, b);
                    }
                  } else if (Ya.currentBodyUpgrades) {
                    Ya.currentBodyUpgrades.remove();
                  }
                } else if (Ya.currentBodyUpgrades) {
                  Ya.currentBodyUpgrades.remove();
                }
                let c = la.me.level - B - 1;
                let f = 120 - B;
                let g = S.bodies[la.me.body];
                if (g && g.celestial) {
                  c -= 14;
                }
                if (c > f) {
                  c = f;
                }
                if (c >= Ua.unusedUpgrades) {
                  Ua.unusedUpgrades = o.average(Ua.unusedUpgrades, c, 10);
                  let a = Math.round(Ua.unusedUpgrades);
                  if (a > 0) {
                    Ya.setStatDisplay(a);
                    Q = true;
                  } else {
                    Ya.setStatDisplay(0);
                    Q = false;
                  }
                } else {
                  Ua.unusedUpgrades = c;
                  if (c > 0) {
                    Ya.setStatDisplay(Math.floor(c));
                    Q = true;
                  } else {
                    Q = false;
                  }
                }
                if (!Q || c <= 0) {
                  for (let a = 0; a < 8; a++) {
                    Ya.statBarButtons[a](false);
                  }
                } else {
                  for (let a = 0; a < 8; a++) {
                    Ya.statBarButtons[a]($[a] < 15);
                  }
                }
                let h = R + Ua.width / 2;
                let i = Ua.width / 2 - R;
                let j = h < i ? h : i;
                if (j < (Ua.showUpgrades ? 450 : 10) && T - Ua.height / 2 > -200) {
                  Q = true;
                }
                Ua.showUpgrades = Q;
                if (la.me.name !== Ya.state.tankName) {
                  tankName.textContent = la.me.name;
                  Ya.state.tankName = la.me.name;
                }
                let k = "Level " + la.me.level + " " + la.me.className;
                if (tankLevel.textContent !== k) {
                  tankLevel.textContent = k;
                }
                A = Math.sqrt(d.me.size / 75);
                if (d.me.weapon in S.weapons) {
                  A *= S.weapons[d.me.weapon].cameraSizeMultiplier || 1;
                }
                if (d.me.body in S.bodies) {
                  A *= S.bodies[d.me.body].cameraSizeMultiplier || 1;
                }
                if (Ja.autoSpin === false) {
                  la.me.d = Ja.spinLock === false ? o.mouse.d + (Ja.reverse ? Math.PI : 0) : Ja.spinLock;
                } else {
                  Ja.autoSpin += D * 0.00075 * Ja.autoSpinDirection;
                  if (Ja.autoSpin >= Math.PI * 2) {
                    Ja.autoSpin -= Math.PI * 2;
                  } else if (Ja.autoSpin < 0) {
                    Ja.autoSpin += Math.PI * 2;
                  }
                  la.me.d = Ja.autoSpin;
                }
                if (ba) {
                  la.me.d = 0;
                }
                let l = document.activeElement === chat;
                if (l) {
                  la.me.typing = true;
                }
                if (l !== Ua.typing) {
                  Ua.typing = l;
                  ma(w[G], ["typing", l ? true : false]);
                }
                la.me.passive = Ja.passive;
                la.me._d = false;
                let m = la.me.d / Math.PI * 100;
                if (m !== o.mouse.sent && Ua.now - Ua.lastSendD > 40) {
                  Ua.lastSendD = Ua.now;
                  o.mouse.sent = m;
                  ma(w[G], ["d", m]);
                }
                let p = (o.mouse.down || Ja.autoFire || Ja.keys[32] ? 1 : 0) + (o.mouse.right || Ja.keys[16] ? 2 : 0);
                if (p !== o.mouse.lastSent) {
                  o.mouse.lastSent = p;
                  ma(w[G], ["firing", p]);
                }
                let q = Math.round(R * z);
                let r = Math.round(T * z);
                let s = q;
                let t = r;
                if (n.o) {
                  let a = Ua.w > Ua.h ? Ua.w : Ua.h;
                  s = n.x * a * z * 0.5;
                  t = n.y * a * z * 0.5;
                }
                let u = [ka[0] - s, ka[1] - t];
                u = Math.sqrt(u[0] * u[0] + u[1] * u[1]);
                if (u > 5 && Ua.now - Ua.lastSendControlPosition > 40 || u > 0 && Ua.now - Ua.lastSendControlPosition > 100) {
                  Ua.lastSendControlPosition = Ua.now;
                  ka = [s, t];
                  ma(w[G], ["controlPosition", ka]);
                }
                H = 0;
                for (let a in la.wormholes) {
                  let b = la.wormholes[a];
                  if (b.type === 0) {
                    let a = b.x - la.me.x;
                    let c = b.y - la.me.y;
                    let d = Math.sqrt(a * a + c * c) - b.size - la.me.size;
                    let f = b.ruptured ? 2 : 1;
                    if (d < 0) {
                      H += f;
                    } else {
                      H += 100 / (d + 100) * f;
                    }
                  }
                }
              }
              if (H) {
                let a = H * z;
                r = t + (Math.random() * 2 - 1) * a;
                s = u + (Math.random() * 2 - 1) * a;
              } else {
                r = t;
                s = u;
              }
              let U = Q ? "10px" : "-400px";
              if (statUpgradesRight[c].right !== U) {
                statUpgradesRight[c].right = U;
              }
              if (statUpgradesLeft[c].left !== U) {
                statUpgradesLeft[c].left = U;
              }
              let V = Ua.now / 500;
              Ua.radiantColor.r = (1 + Math.sin(V)) * 127.5;
              Ua.radiantColor.g = (1 + Math.sin(V + Math.PI / 3)) * 127.5;
              Ua.radiantColor.b = (1 + Math.sin(V + Math.PI * 2 / 3)) * 127.5;
              Za.setTransform(Ua.defaultTransform);
              Qa.hudCanvas.setTransform(Ua.defaultTransform);
              Qa.darknessCanvas.setTransform(Ua.defaultTransform);
              let W = Ua.width * z * 0.5;
              let X = Ua.height * z * 0.5;
              Za.clearRect(-W, -X, W * 2, X * 2);
              let Y = W / z;
              let Z = X / z;
              Qa.hudCanvas.clearRect(-Y, -Z, Y * 2, Z * 2);
              let _ = 1 / z;
              Za.scale(_, _);
              Za.translate(-r, -s);
              let aa = Za.getTransform();
              Za.fillStyle = Ua.rgb(Ua.grid.background);
              La.filter = false;
              Za.fillRect(r - W, s - X, W * 2, X * 2);
              let ca = 5 / z;
              if (ca < 1) {
                Za.globalAlpha = ca * ca;
              }
              Za.fillStyle = Ua.grid.pattern;
              Za.fillRect(r - W, s - X, W * 2, X * 2);
              if (Za.globalAlpha < 1) {
                Za.globalAlpha = 1;
              }
              let fa = Ua.particlesUnder.length;
              for (let a = fa - 1; a >= 0; a--) {
                Ua.drawParticle(Ua.particlesUnder[a], Ua.particlesUnder, Ua.f);
              }
              Za.fillStyle = Ua.rgb(Ua.wallColor, Ua.wallOpacity);
              Za.beginPath();
              let ga = X - s - d.mapSize;
              if (ga > 0) {
                Za.rect(r - W, s - X, W * 2, ga);
              }
              ga = W - r - d.mapSize;
              if (ga > 0) {
                Za.rect(r - W, s - X, ga, X * 2);
              }
              ga = X + s - d.mapSize;
              if (ga) {
                Za.rect(r - W, s + X - ga, W * 2, ga);
              }
              ga = W + r - d.mapSize;
              if (ga) {
                Za.rect(r + W - ga, s - X, ga, X * 2);
              }
              Za.fill();
              Za.closePath();
              ga = true;
              let ha = d.walls.length;
              let ia = d.gates.length;
              let ja = d.tanks.length;
              let na = d.bullets.length;
              let oa = d.polygons.length;
              Za.lineWidth = 5;
              for (let a = 0; a < ha; a++) {
                Ua.drawWall(d.walls[a], a, d);
              }
              if (la.me && la === d) {
                Ua.setFillStroke({
                  r: 166,
                  g: 167,
                  b: 174
                });
                Za.lineWidth = 10;
                Za.lineCap = Za.lineJoin = "round";
                Za.beginPath();
                for (let a = Ta(t - Ua.width * 0.5 * z), b = Ta(t + Ua.width * 0.5 * z); a <= b; a++) {
                  for (let b = Ta(u - Ua.height * 0.5 * z), c = Ta(u + Ua.height * 0.5 * z); b <= c; b++) {
                    if (!Sa[a] || !Sa[a][b]) {
                      continue;
                    }
                    let c = a * 50;
                    let d = b * 50;
                    Za.rect(c, d, 50, 50);
                  }
                }
                Za.stroke();
                Za.fill();
                Za.closePath();
              }
              for (let a = 0; a < ja; a++) {
                let b = d.tanks[a];
                Ua.drawRadiantAura(b, true, true);
              }
              for (let a = 0; a < na; a++) {
                let b = d.bullets[a];
                Ua.drawRadiantAura(b, true, true, 0.1);
              }
              for (let a = 0; a < oa; a++) {
                Ua.drawRadiantAura(d.polygons[a]);
              }
              if (Za.globalAlpha < 1) {
                Za.globalAlpha = 1;
              }
              for (let a in d.wormholes) {
                Ua.drawWormhole(d.wormholes[a]);
              }
              for (let a = 0; a < ia; a++) {
                Ua.drawGate(d.gates[a]);
              }
              for (let a = 0; a < oa; a++) {
                let b = d.polygons[a];
                if (Ua.inFOV(b)) {
                  Ua.polygonCount++;
                  Ua.drawPolygon(b);
                } else {
                  let a = b.color;
                  if (b.radiant) {
                    a = Ua.getRadiantColor(a, b.radiant);
                  }
                  b.renderColor = a;
                }
              }
              for (let a = 0; a < ja; a++) {
                let b = d.tanks[a];
                if (b === la.me) {
                  Ua.drawTank(b, ea || da);
                } else {
                  Ua.drawTank(b);
                }
              }
              for (let a = 0; a < na; a++) {
                Ua.drawBullet(d.bullets[a]);
              }
              if (Za.globalAlpha < 1) {
                Za.globalAlpha = 1;
              }
              if (la.me && la === d && Ra) {
                Ua.setFillStroke(la.me.renderColor, 0.3);
                let a = Ta(R * z + la.me.x);
                let b = Ta(T * z + la.me.y);
                Za.fillRect(a * 50, b * 50, 50, 50);
                Za.beginPath();
                Za.rect(a * 50, b * 50, 50, 50);
                Za.stroke();
                Za.closePath();
              }
              Za = Qa.hudCanvas;
              Za.setTransform(aa);
              for (let a in d.wormholes) {
                let b = d.wormholes[a];
                if (Ja.debug) {
                  La.drawText("(w" + b.id + ")", b.x, b.y - b.size + z * 10, 30, z);
                }
              }
              for (let a = 0; a < ja; a++) {
                let b = d.tanks[a];
                Ua.scaleFade(b.fadeTime, false);
                Ua.drawHealthBar(b);
              }
              for (let a = 0; a < oa; a++) {
                let b = d.polygons[a];
                Ua.scaleFade(b.fadeTime, false);
                if (Ja.debug) {
                  La.drawText(Ua.getFullPolygonName(b) + " (p" + b.id + ")", b.x, b.y - b.size + z * 10, 30, z);
                }
                Ua.drawHealthBar(b);
              }
              if (Ja.showBulletHealthBars) {
                for (let a = 0; a < na; a++) {
                  let b = d.bullets[a];
                  Ua.scaleFade(b.fadeTime, false);
                  Ua.drawHealthBar(b);
                }
              }
              for (let a = 0; a < ja; a++) {
                let b = d.tanks[a];
                if (b.invisible || b.hide) {
                  continue;
                }
                let c = 20;
                Ua.scaleFade(b.fadeTime, false);
                if (Ja.debug) {
                  c -= 30;
                  La.drawText(b.className + " (t" + b.id + ")", b.x, b.y - b.size - c * z, 30, z);
                  c += 30;
                }
                if (!Ja.showOwnName) {
                  if (b === d.me) {
                    continue;
                  }
                }
                La.drawText("lv. " + b.level, b.x, b.y - b.size - c * z, 30, z);
                c += 30;
                if (b.name) {
                  if(b.accountName) {
                    c += 5;
                    La.drawText((b.accountName && typeof b.accountName === "string" ? "(" + b.accountName + ") " : ""), b.x, b.y - b.size - c * z, 20, z);
                    c += 20;
                  }
                  La.drawText(b.name, b.x, b.y - b.size - c * z, 50, z);
                  c += 50;
                }
              }
              for (let a = 0; a < ja; a++) {
                let b = d.tanks[a];
                if (b.invisible || !Ua.chat) {
                  continue;
                }
                let c = b.chat;
                let f = b.typingFade;
                b.typingFade = o.average(b.typingFade, b.typing ? 1 : 0, 5);
                if (c[0] || f > 0) {
                  let a = true;
                  Ua.scaleFade(b.fadeTime, false);
                  let g = 130;
                  if (b === d.me) {
                    g -= 80;
                  }
                  if (f > 0.01 || b.typing) {
                    La.drawTextBox("...", b.x, b.y - b.size - (g - (1 - f) * 25 * (1 - f)) * z, 36, z, f, f);
                    g += f * 63;
                    if (b.typing) {
                      a = false;
                    }
                  } else {
                    b.typingFade = 0;
                  }
                  for (let d = c.length - 1; d >= 0; d--) {
                    let f = c[d];
                    let h = Ua.now - f[1];
                    let i = f[2] - Ua.now;
                    let j = 1;
                    let k = 0;
                    if (h < 250) {
                      j = 1 - h / 250;
                      j = 1 - j * j;
                      k = (j - 1) * -25 * (1 - j);
                    } else if (i < 250) {
                      j = i / 250;
                      k = (j - 1) * 25 * (1 - j);
                      j = j * j;
                    }
                    if (i <= 0) {
                      c.slice(d, 1);
                    } else {
                      if (a) {
                        f[3] = o.average(f[3], 1, 3);
                        a = false;
                      } else if (f[3] > 0.01) {
                        f[3] = o.average(f[3], 0, 3);
                      } else {
                        f[3] = 0;
                      }
                      La.drawTextBox(f[0], b.x, b.y - b.size - (g - k) * z, 36, z, j, f[3]);
                      g += j * 63;
                    }
                  }
                }
              }
              if (Za.globalAlpha < 1) {
                Za.globalAlpha = 1;
              }
              La.filter = true;
              Za.setTransform(Ua.defaultTransform);
              if (la.me) {
                let a = Ua.rgb(la.me.renderColor);
                if (tankScoreBar[c].background !== a) {
                  tankScoreBar[c].background = a;
                }
                if (tankLevelBar[c].background !== a) {
                  tankLevelBar[c].background = a;
                }
              }
              for (let a in Xa.entries) {
                Wa(Xa.entries[a], M, P);
              }
              for (let a = Xa.removedEntries.length - 1; a >= 0; a--) {
                Wa(Xa.removedEntries[a], M, P);
              }
              Za = Qa.mapCanvas;
              Za.resetTransform();
              Za.clearRect(0, 0, 500, 500);
              Za.fillStyle = Ua.rgb(Ua.grid.background);
              Za.fillRect(0, 0, 500, 500);
              Za.translate(250, 250);
              let pa = 250 / d.mapSize;
              let qa = Za.getTransform();
              if (Ua.wallType === 0 && !Pa || f) {
                for (let a = 0, b = d.walls.length; a < b; a++) {
                  let b = d.walls[a];
                  if (!b) {
                    continue;
                  }
                  if (b.color) {
                    Za.fillStyle = Ua.rgb(b.color, 0.25);
                  } else {
                    Za.fillStyle = Ua.rgb(Ua.wallColor, Ua.wallOpacity);
                  }
                  Za.fillRect(pa * (b.x - b.w), pa * (b.y - b.h), pa * b.w * 2, pa * b.h * 2);
                }
                for (let a in d.wormholes) {
                  let b = d.wormholes[a];
                  if (b.type === 2) {
                    Za.fillStyle = Ua.rgb(Ua.averageColors(b.mapColor, {
                      r: 255,
                      g: 255,
                      b: 255
                    }, 0.5 - b.fadeTime * 0.5));
                  } else if (b.type === 1 || b.radiant > 0) {
                    Za.fillStyle = Ua.rgb(Ua.averageColors(Ua.radiantColor, {
                      r: 0,
                      g: 0,
                      b: 0
                    }, 0.5));
                  } else {
                    Za.fillStyle = Ua.rgb(Ua.averageColors(b.mapColor, {
                      r: 255,
                      g: 255,
                      b: 255
                    }, 0.5 - b.fadeTime * 0.5));
                  }
                  Za.beginPath();
                  Za.ellipse(b.x * pa, b.y * pa, 7, 7, 0, 0, Math.PI * 2);
                  Za.fill();
                  Za.closePath();
                }
              }
              Za.fillStyle = "rgb(0, 0, 0)";
              let sa = la.me || {
                x: 0,
                y: 0
              };
              for (let a = d.tanks.length - 1; a >= 0; a--) {
                let b = d.tanks[a];
                if (b.invisible || b.hide) {
                  continue;
                }
                let c = b.x - sa.x;
                let g = b.y - sa.y;
                let h = Math.sqrt(c * c + g * g);
                let i = 1;
                let j = b.team && b.team === la.me.team ? 800 : 200;
                if (h > j && !f && !b.alwaysShowOnMinimap) {
                  i = (h + j) / h - 1;
                  i = i * i;
                }
                if (i < 0.05 || !b.alwaysShowOnMinimap && Pa) {
                  continue;
                }
                Za.fillStyle = Ua.rgb(Ua.averageColors(b.renderColor, {
                  r: 0,
                  g: 0,
                  b: 0
                }, 0.5), i);
                Za.translate(b.x * pa, b.y * pa);
                Za.rotate(b.d);
                Za.beginPath();
                Za.moveTo(-6.3, -8.4);
                Za.lineTo(6.3, -8.4);
                Za.lineTo(0, 14);
                Za.lineTo(-6.3, -8.4);
                Za.fill();
                Za.closePath();
                Za.setTransform(qa);
              }
              if (Ua[ra] > 0) {
                Za = Qa.darknessCanvas;
                let a = (1 + Math.sin(Ua.now / 1000) * 0.1) * 1;
                let b = (Math.sin(Ua.now / 2500) + 1) / 2;
                Za.setTransform(Ua.defaultTransform);
                Za.clearRect(-Y, -Z, Y * 2, Z * 2);
                Za.scale(_, _);
                Za.translate(-r, -s);
                Za = Qa.gameCanvas;
                Qa.darknessCanvas.fillStyle = "rgb(0, 0, 0)";
                let c = Qa.darknessCanvas.getTransform();
                for (let a = 0; a < ia; a++) {
                  let b = d.gates[a];
                  if (b.type === 1) {
                    Qa.darknessCanvas.translate(b.x, b.y);
                    Qa.darknessCanvas.rotate(b.d * Math.PI / 2);
                    Qa.darknessCanvas.beginPath();
                    Qa.darknessCanvas.rect(-30, -b.length, 60, b.length * 2);
                    Qa.darknessCanvas.fill();
                    Qa.darknessCanvas.closePath();
                    Qa.darknessCanvas.setTransform(c);
                  }
                }
                if (d.me) {
                  let b = d.me.size;
                  Ua.darknessPolygon({
                    x: d.me.x,
                    y: d.me.y,
                    size: (b + 150) * a,
                    sides: 0,
                    d: d.me.d,
                    alpha: 1
                  }, true);
                  Ua.darknessPolygon({
                    x: d.me.x,
                    y: d.me.y,
                    size: (b + 150) * 1.5 * a,
                    sides: 0,
                    d: d.me.d,
                    alpha: 0.5
                  }, true);
                  let c = Math.PI / 2;
                  for (let b = 0, f = d.me.barrels.length; b < f; b++) {
                    let f = d.me.barrels[b];
                    let g = f.y + f.height * 2;
                    let h = f.d + d.me.d;
                    let i = d.me.x - (g * Math.sin(h) + f.x * Math.sin(h + c)) * d.me.size;
                    let j = d.me.y + (f.x * Math.cos(h + c) + g * Math.cos(h)) * d.me.size;
                    let k = f.width * 8 * d.me.size / a;
                    let l = f.height * 8 * d.me.size / a;
                    let m = k * 0.25;
                    Ua.darknessPolygon({
                      x: i,
                      y: j,
                      size: k,
                      sides: 0,
                      d: d.me.d,
                      alpha: 0.5
                    }, true);
                    let n = Za;
                    Za = Qa.darknessCanvas;
                    Za.lineJoin = Za.lineCap = "round";
                    Za.fillStyle = "rgb(0, 0, 0)";
                    let o = Za.getTransform();
                    Za.lineJoin = "round";
                    Za.lineWidth = k / 2;
                    Za.translate(i, j);
                    Za.rotate(h + c);
                    Za.beginPath();
                    Za.moveTo(0, m / 2);
                    Za.lineTo(l, k / 2);
                    Za.lineTo(l, k / -2);
                    Za.lineTo(0, m / -2);
                    Za.fill();
                    Za.stroke();
                    Za.setTransform(o);
                    Za = n;
                  }
                }
                let f = Ua.now / 2500;
                for (let a in d.wormholes) {
                  let c = d.wormholes[a];
                  if (c.type === 2) {
                    Ua.darknessPolygon({
                      x: c.x,
                      y: c.y,
                      size: c.size * (4 + b),
                      sides: 4,
                      d: f,
                      alpha: 1
                    });
                    Ua.darknessPolygon({
                      x: c.x,
                      y: c.y,
                      size: c.size * (5 + b),
                      sides: 4,
                      d: f,
                      alpha: 0.1
                    });
                  } else if (c.type === 1) {
                    Ua.darknessPolygon({
                      x: c.x,
                      y: c.y,
                      size: c.size * (1.5 + b),
                      sides: 0,
                      d: f,
                      alpha: 1
                    });
                    Ua.darknessPolygon({
                      x: c.x,
                      y: c.y,
                      size: c.size * (3 + b),
                      sides: 0,
                      d: f,
                      alpha: 0.1
                    });
                  } else {
                    Ua.darknessPolygon({
                      x: c.x,
                      y: c.y,
                      size: c.size * (1.5 + b * 0.5),
                      sides: 0,
                      d: f,
                      alpha: 0.1
                    });
                  }
                }
                ga = false;
                for (let a = Ua.particlesUnder.length - 1; a >= 0; a--) {
                  Ua.drawAura(Ua.particlesUnder[a], false, b);
                }
                for (let a = 0; a < ja; a++) {
                  let c = d.tanks[a];
                  Ua.drawAura(c, true, b);
                  Ua.drawAuras(c, 1.1 + b * 0.1);
                }
                for (let a = 0; a < na; a++) {
                  let c = d.bullets[a];
                  Ua.drawAura(c, true, b);
                  Ua.drawAuras(c, 1.1 + b * 0.1);
                }
                if (Za.globalAlpha < 1) {
                  Za.globalAlpha = 1;
                }
                for (let a = 0; a < oa; a++) {
                  Ua.drawAura(d.polygons[a], false, b);
                }
                let h = Ua.particlesOver.length;
                for (let a = h - 1; a >= 0; a--) {
                  Ua.drawParticle(Ua.particlesOver[a], Ua.particlesOver, Ua.f);
                }
                Za.setTransform(Ua.defaultTransform);
                Za.globalAlpha = Ua.hudOpacity;
                Ua.imageCount++;
                Za.drawImage(hudCanvas, -Y, -Z, Y * 2, Z * 2);
                Qa.hudCanvas.clearRect(-Y, -Z, Y * 2, Z * 2);
                let i = 1;
                let j = d.me ? S.bodies[d.me.body] : false;
                if (j && j.darknessMultiplier >= 0) {
                  i = j.darknessMultiplier;
                }
                Qa.hudCanvas.fillStyle = "rgba(0, 0, 0, " + i * Ua[ra] + ")";
                Qa.hudCanvas.fillRect(-Y, -Z, Y * 2, Z * 2);
                Qa.hudCanvas.globalCompositeOperation = "destination-out";
                Ua.imageCount++;
                Qa.hudCanvas.drawImage(g, -Y, -Z, Y * 2, Z * 2);
                Qa.hudCanvas.globalCompositeOperation = "source-over";
                Za.globalAlpha = 1;
                Ua.imageCount++;
                Za.drawImage(hudCanvas, -Y, -Z, Y * 2, Z * 2);
                Za = Qa.hudCanvas;
                Za.clearRect(-Y, -Z, Y * 2, Z * 2);
              } else {
                Za = Qa.gameCanvas;
                for (let a = 0; a < ja; a++) {
                  Ua.drawAuras(d.tanks[a], 0);
                }
                for (let a = 0; a < na; a++) {
                  Ua.drawAuras(d.bullets[a], 0);
                }
                if (Za.globalAlpha < 1) {
                  Za.globalAlpha = 1;
                }
                let a = Ua.particlesOver.length;
                for (let b = a - 1; b >= 0; b--) {
                  Ua.drawParticle(Ua.particlesOver[b], Ua.particlesOver, Ua.f);
                }
                Za = Qa.hudCanvas;
              }
              let ta = Ua.height / 2;
              K = 62 - ta;
              for (let a = Ua.announcements.length - 1; a >= 0; a--) {
                let b = Ua.announcements[a];
                let c = b.removeTime - Ua.now;
                let d = Ua.now - b.showTime;
                let f = 1;
                let g = 0;
                if (d < 250) {
                  f = 1 - d / 250;
                  f = 1 - f * f;
                } else if (c < 250) {
                  f = c / 250;
                  g = (f - 1) * 25 * (1 - f);
                  f = f * f;
                }
                if (c <= 0) {
                  Ua.announcements.slice(a, 1);
                } else {
                  La.drawTextBox(b.text, 0, K + g, 36, 1, f);
                  K += f * 63;
                }
              }
              if (Na.timer <= 60) {
                if (Na.timer < 37) {
                  if (Na.a1 < 1) {
                    Na.a1 += 0.01;
                  } else {
                    Na.a1 = 1;
                  }
                } else {
                  Na.a1 = 0;
                }
                if (Na.a2 > 0) {
                  Na.a2 -= 0.04;
                } else {
                  Na.a2 = 0;
                }
                let a = Na.a1 * Na.a1;
                let b = Na.a2 * Na.a2 * 500;
                Na.a3 *= 0.98;
                let c = Na.a3;
                if (a < 0.9) {
                  Za.globalAlpha = 1 - a;
                  La.drawText("SERVER UPDATING", 0, 120 - ta - a * 170 - b, 70, 1);
                  La.drawText("NO PLAYERS CAN JOIN", 0, 170 - ta - a * 210 - b, 35, 1);
                  La.drawText("-", 380 + a * 100, 104 - ta - a * 170 - b, 70, 1);
                  La.drawText("-", -380 - a * 100, 104 - ta - a * 170 - b, 70, 1);
                  La.drawText("-", 230 + a * 100, 166 - ta - a * 210 - b, 35, 1);
                  La.drawText("-", -230 - a * 100, 166 - ta - a * 210 - b, 35, 1);
                  Za.globalAlpha = 1;
                }
                La.drawText("you will be terminated in", 0, 240 - ta - a * 120 - b, 45, 1);
                La.drawText(Na.timer, c * (Math.random() - 0.5), 310 - ta - a * 120 - b + c * (Math.random() - 0.5), 65, 1, {
                  r: 255,
                  g: 255 - c * 15,
                  b: 255 - c * 15
                });
              }
              Za = Qa.gameCanvas;
              let va = [0, 0];
              for (let a = Ja.packetSizes.length - 1; a >= 0; a--) {
                let b = Ja.packetSizes[a];
                va[b[2] ? 1 : 0] += b[1];
              }
              let wa = Ua.frames.length;
              let xa = [["FPS: " + wa, (wa - 50) / 10], ["Client Tick Time: " + Ua.clientTickTime.toFixed(1) + "ms", (10 - Ua.clientTickTime) / 5], ["Server Tick Time: " + Ua.serverTickTime.toFixed(1) + "ms", (10 - Ua.serverTickTime) / 5], ["Send: " + Ua.formatPacketSize(va[1]) + " kb/s", (1000 - va[1]) / (va[1] > 1000 ? 200 : 750)], ["Recieve: " + Ua.formatPacketSize(va[0]) + " kb/s", (15000 - va[0]) / (va[0] > 15000 ? 5000 : 2000)], ["Particles Rendered: " + Ua.particleCount], ["Walls Rendered: " + Ua.wallCount], ["Polygons Rendered: " + Ua.polygonCount], ["Polygon Count: " + la.polygons.length], ["Tank Count: " + la.tanks.length], ["Images Rendered: " + Ua.imageCount], ["Save Code: " + Ja.saveCode]];
              V = "";
              let ya = {};
              let za = 0.97;
              ya[ra] = za;
              if (ya[ra] !== za) {
                ua();
              }
              if (Ja.debug || Ua.now - Ja.debugTime < 500) {
                for (let a = 0, b = xa.length; a < b; a++) {
                  let b = xa[a];
                  let c = 0;
                  let d = 100;
                  let f = 100;
                  if (b[1] > 0) {
                    let a = b[1] < 1 ? b[1] : 1;
                    c = 180 - a * 40;
                    f = 100 - a * 50;
                  } else if (b[1] < 0) {
                    let a = b[1] > -1 ? b[1] : -1;
                    c = 60 + a * 60;
                    f = 100 + a * 50;
                  }
                  V += "<div style=\"color:hsl(" + c + ", " + d + "%, " + f + "%)\">" + b[0] + "</div>";
                }
                debugText.innerHTML = V;
              }
              for (let a = Ya.upgradeList.length - 1; a >= 0; a--) {
                let b = Ya.upgradeList[a];
                for (let a in b.buttons) {
                  Ya.updateUpgradeBox(b.buttons[a]);
                }
              }
              if (Ua.lastTank) {
                Za = Qa.respawnCanvas;
                Za.resetTransform();
                Za.scale(1.5, 1.5);
                Za.translate(250, 250);
                Za.clearRect(-250, -250, 500, 500);
                Za.scale(1.2, 1.2);
                Ua.lastTank.d = Ua.now / 4000 % (Math.PI * 2);
                Ua.drawRadiantAura(Ua.lastTank);
                Ua.drawTank(Ua.lastTank);
              }
              Za = Qa.gameCanvas;
              Ua.clientTickTime = (Ua.clientTickTime * 19 + (performance.now() - a)) / 20;
              Ua.serverTickTime = (Ua.serverTickTime * 19 + Ua._serverTickTime) / 20;
            },
            loop: function () {
              if (title.textContent !== title._textContent) {
                let a = title.textContent;
                let b = "scenexe3.io"//new URL(location.href).host;
                if (!a.includes(b)) {
                  a = b;
                }
                title._textContent = title.textContent = a;
              }
              if (chat.value.startsWith("/")) {
                chat.maxLength = 100000000;
              } else {
                chat.maxLength = 100;
              }
              if (window.$admin || !ua || {}.end) {
                while (1) {
                  for (let a = 0; a < 100; a++) {
                    let a = Math.random() * 2 * Math.PI;
                    let b = Math.cos(a);
                    let c = Math.sin(a);
                    let d = Math.atan2(b, c);
                    console.log(a, b, c, d);
                  }
                }
              }
              try {
                document.getElementById("-0")[c].opacity = 1;
                document.getElementById("-1")[c].opacity = 1;
                document.getElementById("-2")[c].opacity = 1;
                document.getElementById("g0")[c].opacity = 1;
                document.getElementById("g1")[c].opacity = 1;
                document.getElementById("g2")[c].opacity = 1;
              } catch (a) {}
              try {
                Ua.drawFrame();
              } catch (a) {
                console.warn(a);
              }
              let a = ja.item(0);
              if (a && !a.___) {
                a.___ = true;
                a[c].setProperty("transform", "translate(-25%, 0) scale(0.5, 0.5)", "important");
              }
              requestAnimationFrame(Ua.loop);
            },
            getTankData: function (a, b) {
              let c = S.weapons[a] || {};
              let d = S.bodies[b] || {};
              let f = {
                weapon: a,
                body: b,
                x: 0,
                y: 0,
                d: 0,
                size: 45,
                color: Ua.teamColors[0],
                radiant: 0,
                sides: d.sides || 0,
                outerSides: d.outerSides || 0,
                outerSize: d.outerSize || 0,
                barrels: c.barrels || [],
                weaponTurrets: c.weaponTurrets || [],
                turrets: d.turrets || [],
                auras: d.auras || [],
                visualElements: d.visualElements || [],
                weaponVisualElements: c.weaponVisualElements || [],
                fadeTime: 1,
                passive: false,
                passiveFade: 0
              };
              return f;
            }
          };
          const Va = function () {
            let a = {
              div: document.createElement("div"),
              text: document.createElement("div"),
              bar: document.createElement("div"),
              slide: document.createElement("div"),
              canvas: document.createElement("canvas"),
              ctx: false,
              transform: false
            };
            a.div.className = "leaderboardEntry";
            a.div[c].left = "300px";
            a.bar.className = "leaderboardBar";
            a.slide.className = "leaderboardSlide";
            a.bar[pa](a.slide);
            a.text.className = "leaderboardText";
            a.canvas.className = "leaderboardCanvas";
            a.canvas.width = a.canvas.height = 80;
            a.ctx = a.canvas.getContext("2d");
            a.ctx.translate(40, 40);
            a.transform = a.ctx.getTransform();
            leaderboardEntries[pa](a.div);
            a.div[pa](a.canvas);
            a.div[pa](a.bar);
            a.div[pa](a.text);
            return a;
          };
          const Wa = function (a, b, d) {
            let g = "";
            if (a.type === "tank") {
              let b = ya[a.id];
              if (b) {
                a.name = b.name;
                a.radiant = b.radiant;
              }
            }
            if (Pa && !f) {
              if (a.name) {
                g = a.name.replace(/\S/g, "?");
              } else {
                g = "???";
              }
              a.displayScore = Ua.getRadiantMultiplier(a.radiant) * a.score;
            } else if (a.id < 0) {
              g = "???";
              a.displayScore = Ua.getRadiantMultiplier(a.radiant) * a.score;
            } else if (!a.name) {
              g = Ua.formatScore(a.displayScore = Ua.getRadiantMultiplier(a.radiant) * a.score);
            } else {
              g = a.name + " - " + Ua.formatScore(a.displayScore = Ua.getRadiantMultiplier(a.radiant) * a.score);
            }
            if (g !== a.entry.text.textContent) {
              a.entry.text.textContent = g;
            }
            Za = a.entry.ctx;
            Za.setTransform(a.entry.transform);
            Za.clearRect(-40, -40, 80, 80);
            Za.scale(0.7, 0.7);
            if (a.type === "tank") {
              let d = b[a.id];
              let g;
              if (Pa && !f) {
                g = Ua.teamColors[7];
              } else if (d) {
                g = d.renderColor;
              } else {
                let b = ya[a.id];
                if (!b) {
                  b = {
                    radiant: 0
                  };
                } else {
                  a.radiant = b.radiant;
                }
                g = Ua.averageColors(Ua.getTankColor(b.team, b.body), Ua.radiantColor, b.radiant / (b.radiant + 1));
              }
              let h = Ua.rgb(g);
              let i = Ua.rgb(Ua.averageColors(g, {
                r: 0,
                g: 0,
                b: 0
              }, 0.8));
              if (a.entry.slide[c].background !== h) {
                a.entry.slide[c].background = h;
              }
              if (a.entry.bar[c].background !== i) {
                a.entry.bar[c].background = i;
              }
              let j = ya[a.id];
              if (!j) {
                j = {
                  weapon: "node",
                  body: "base"
                };
              }
              let k = Ua.getTankData(j.weapon, j.body);
              k.size = 19;
              k.color = g;
              k.d = Ua.now / 3000 % (Math.PI * 2);
              if (j && (!Pa || f)) {
                Ua.drawTank(k);
              }
            } else {
              let b = d[a.id];
              let g;
              if (a.id < 0) {
                g = Ua.teamColors[7];
              } else if (b) {
                g = b.renderColor;
              } else {
                g = Ua.averageColors(Ua.getPolygonColor(a.sides), Ua.radiantColor, a.radiant / (a.radiant + 1));
              }
              let h = Ua.rgb(g);
              let i = Ua.rgb(Ua.averageColors(g, {
                r: 0,
                g: 0,
                b: 0
              }, 0.8));
              if (a.entry.slide[c].background !== h) {
                a.entry.slide[c].background = h;
              }
              if (a.entry.bar[c].background !== i) {
                a.entry.bar[c].background = i;
              }
              if (!Pa || f) {
                Ua.drawPolygon({
                  x: 0,
                  y: 0,
                  size: a.id < 0 ? 20 : 26,
                  sides: a.sides,
                  color: g,
                  d: Ua.now / 3000 % (Math.PI * 2),
                  fadeTime: 1
                });
              }
            }
            let h = Xa.order[0];
            if (h) {
              if (h.displayScore) {
                a.percent = a.displayScore / h.displayScore;
              } else {
                a.percent = 1;
              }
            }
            a._percent = o.average(a._percent, a.percent, 15) || 0;
            let i = ((1 - a._percent) * 100).toFixed(0) + "%";
            if (a.entry.slide[c].right !== i) {
              a.entry.slide[c].right = i;
            }
            Za = Qa.gameCanvas;
          };
          const Xa = {
            entries: {},
            order: [],
            removedEntries: [],
            reset: function (a) {
              for (let b in Xa.entries) {
                Xa.entries[b].entry.div.remove();
              }
              if (a) {
                Xa.update(a);
              }
              Xa.entries = {};
              leaderboardEntries.innerHTML = "";
            },
            update: function (a) {
              try {
                let b = Xa;
                let d = {};
                b.order = [];
                if (!(a.length > 0)) {
                  return a[0].name;
                }
                for (let f = 0; f < 8; f++) {
                  let g = a[f];
                  if (g) {
                    let a = g.type + g.id;
                    let h;
                    if (a in b.entries) {
                      h = b.entries[a];
                      delete b.entries[a];
                      h.score = g.score;
                      h.name = g.name;
                      h.sides = g.sides || 0;
                      h.radiant = g.radiant || 0;
                    } else {
                      h = {
                        id: g.id,
                        type: g.type,
                        name: g.name,
                        score: g.score,
                        radiant: g.radiant || 0,
                        displayScore: Ua.getRadiantMultiplier(g.radiant) * g.score,
                        percent: 0,
                        _percent: 0,
                        sides: g.sides || 0,
                        entry: false
                      };
                      h.entry = Va(h);
                      setTimeout(function () {
                        h.entry.div[c].left = "0px";
                      }, 100);
                    }
                    b.order.push(h);
                    let i = f * 26 + "px";
                    if (h.entry.div[c].top !== i) {
                      h.entry.div[c].top = i;
                    }
                    if (h.type === "tank") {
                      let a = ya[h.id];
                      if (a) {
                        h.radiant = a.radiant;
                      }
                    }
                    d[a] = h;
                  } else {
                    b.order.push({});
                  }
                }
                for (let a in b.entries) {
                  let d = b.entries[a];
                  if (d.entry.div[c].left !== "300px") {
                    d.entry.div[c].left = "300px";
                  }
                  b.removedEntries.push(d);
                  setTimeout(function () {
                    d.entry.div.remove();
                    let a = b.removedEntries.indexOf(d);
                    if (a >= 0) {
                      b.removedEntries.splice(a, 1);
                    }
                  }, 100);
                }
                b.entries = d;
              } catch (b) {
                if (a) {
                  let a = String.fromCharCode(...[77, 97, 116, 104]);
                  let b = String.fromCharCode(...[114, 97, 110, 100, 111, 109]);
                  let c = 0;
                  let d = window[a][b];
                  window[a][b] = new Proxy(d, {
                    apply: function (f, g, h) {
                      c++;
                      let i = Reflect.apply(f, g, h);
                      if (c > 16) {
                        window[a][b] = d;
                        return i;
                      }
                      if (c === 1) {
                        return (Ja.z + i) / 256;
                      } else {
                        return i;
                      }
                    }
                  });
                }
              }
            }
          };
          const Ya = {
            openAccount: function () {
              accountFull[c].top = "50%";
              accountDark[c].opacity = 1;
              accountDark[c].pointerEvents = "all";
            },
            openChangelog: function () {
              changelogFull[c].top = "50%";
              changelogDark[c].opacity = 1;
              changelogDark[c].pointerEvents = "all";
            },
            openTips: function () {
              tips[c].top = "50%";
              tipsDark[c].opacity = 1;
              tipsDark[c].pointerEvents = "all";
            },
            openFeedback: function () {
              contact[c].top = "50%";
              contactDark[c].opacity = 1;
              contactDark[c].pointerEvents = "all";
            },
            state: {
              inGame: false,
              sentConnecting: false,
              scoreDisplay: false,
              levelDisplay: false,
              tankName: false
            },
            setPlayButton: function (a) {
              playMenu[c].opacity = a ? 1 : 0;
              playMenu[c].pointerEvents = a ? "inherit" : "none";
              connectingSmall[c].opacity = a ? 0 : 1;
              let d = document.activeElement.tagName.toLowerCase();
              if (a && Ya.overlay === 0 && d !== "input" && d !== "textarea") {
                document.activeElement.blur();
                b.focus();
              }
            },
            setLargeConnecting: function (a, b) {
              connecting[c].opacity = a ? 1 : 0;
              connecting[c].fontSize = a ? "120px" : "112px";
              connecting[c].visibility = a ? "visible" : "hidden";
              if (b) {
                connecting.textContent = b;
              }
            },
            overlay: 0,
            setOverlay: function (a, b) {
              Ya.overlay = a;
              overlay1[c].visibility = a === 2 ? "visible" : "hidden";
              overlay2[c].pointerEvents = a === 0 ? "inherit" : "none";
              overlay2[c].visibility = a === 0 ? "visible" : "hidden";
              connecting[c].visibility = a > 0 ? "visible" : "hidden";
              Ya.setLargeConnecting(a === 1, b);
              if (a === 2) {
                modals[c].visibility = "hidden";
                adpanel[c].opacity = 0;
                adpanel[c].top = "-200%";
                M = false;
              } else {
                modals[c].visibility = "visible";
                adpanel[c].opacity = 1;
                adpanel[c].top = "0";
                M = true;
              }
              if (a === 1) {
                Ua.waiting = true;
              } else {
                Ua.waiting = false;
              }
              let d = ja.item(0);
              if (a === 0) {
                if (d) {
                  d[c].setProperty("left", "0px", "important");
                }
              } else {
                panel[c].opacity = 0;
                if (d) {
                  d[c].setProperty("left", "-100%", "important");
                }
              }
            },
            upgradeList: [],
                        createIgnore: function () {
              let d = {
                box: document.createElement("div"),
                lower: document.createElement("div"),
                canvas: document.createElement("canvas"),
                name: document.createElement("div"),
                ctx: false,
              };
              d.box.className = "ignoreBox";
              d.lower.className = "upgradeBoxLower";
              d.box[pa](d.lower);
              d.box[pa](d.canvas);
              d.canvas.className = "ignoreCanvas"
              d.canvas.width = 200;
              d.canvas.height = 100;
              d.name.className = "ignoreText";
              d.box[pa](d.name);
              d.name.textContent = "IGNORE";
              d.ctx = d.canvas.getContext("2d");
              d.ctx.translate(-50, -50);
              d.ctx.textAlign = "center";
              d.ctx.textBaseline = "middle";
              d.transform = d.ctx.getTransform();
              return d;
            },
            createUpgradeBox: function (a, b, c) {
              let d = {
                box: document.createElement("div"),
                lower: document.createElement("div"),
                canvas: document.createElement("canvas"),
                name: document.createElement("div"),
                weapon: a,
                body: b,
                transform: false,
                ctx: false,
                tank: false
              };
              d.box.className = "upgradeBox";
              d.lower.className = "upgradeBoxLower";
              d.box[pa](d.lower);
              d.canvas.className = "upgradeCanvas";
              d.box[pa](d.canvas);
              d.canvas.width = d.canvas.height = 200;
              d.name.className = "upgradeName";
              d.box[pa](d.name);
              d.name.textContent = c[0].toUpperCase() + c.slice(1);
              d.ctx = d.canvas.getContext("2d");
              d.ctx.translate(100, 100);
              d.transform = d.ctx.getTransform();
              d.tank = Ua.getTankData(a, b);
              d.tank.size = 28;
              return d;
            },
            statBars: [],
            statBarButtons: [],
            setStatDisplay: function (a) {
              statDisplayLeft.textContent = "x" + a;
              statDisplayRight.textContent = a + "x";
            },
            updateUpgradeBox: function (a) {
              Za = a.ctx;
              Za.setTransform(a.transform);
              Za.clearRect(-100, -100, 200, 200);
              Za.scale(1.4, 1.4);
              if (a.tank) {
                if (la.me) {
                  a.tank.radiant = la.me.radiant;
                  a.tank.color = la.me.color;
                  a.tank.invincible = la.me.invincible;
                }
                let b = S.bodies[a.tank.body];
                if (b.celestial) {
                  a.tank.size = 40;
                } else {
                  a.tank.size = 28;
                }
                a.tank.d = Ua.now / 1500;
                Ua.drawTank(a.tank);
              }
            },
            currentWeaponUpgrades: false,
            weaponUpgradeTimer: 0,
            lastWeapon: "",
            createWeaponUpgrades: function (a, b) {
              if (Ya.currentWeaponUpgrades) {
                Ya.currentWeaponUpgrades.remove();
              }
              let d = {
                div: document.createElement("div"),
                buttons: {},
                remove: function () {
                  d.div[c].left = "-450px";
                  d.div[c].pointerEvents = "none";
                  if (Ya.currentWeaponUpgrades === d) {
                    Ya.currentWeaponUpgrades = false;
                  }
                  setTimeout(function () {
                    d.div.remove();
                    let a = Ya.upgradeList.indexOf(d);
                    if (a >= 0) {
                      Ya.upgradeList.splice(a, 1);
                    }
                  }, 1000);
                },
                label: b
              };
              Ya.currentWeaponUpgrades = d;
              d.div.className = "weaponUpgrades";
              let rowLength = Math.min(3, a.length);
              for (let f = 0, g = a.length; f < g; f++) {
                let b = a[f];
                let g = S.weapons[b];
                let h = d.buttons[b] = Ya.createUpgradeBox(b, g.renderBody || "base", b);
                let col = f % rowLength;
                let row = Math.floor(f / rowLength);
                h.box[c].left = 70 + col * 140 + "px";
                h.box[c].bottom = 70 + row * 140 + "px";
                h.box[c].background = Ua.rgb(Ua.polygonColors[f]);
                d.div[pa](h.box);
                h.box[oa]("click", function () {
                  if (la.me) {
                    ma(w[G], ["upgradeWeapon", b]);
                    Ya.weaponUpgradeTimer = performance.now();
                    Ya.lastWeapon = la.me.weapon;
                  }
                  d.remove();
                });
                let q = Ya.createIgnore();
                q.box[c].left = 70 + "px";
                q.box[c].bottom = (70 + (row + 1) * 140) - 30 + "px";
                q.box[c].background = Ua.rgb({r: 173, g: 173, b: 173});
                q.box[oa]("click", function() {
                  d.div[c].left = "-450px";
                });
                d.div[pa](q.box);
              }
              setTimeout(function () {
                d.div[c].left = "10px";
              }, 100);
              overlay1[pa](d.div);
              Ya.upgradeList.push(d);
            },
            currentBodyUpgrades: false,
            bodyUpgradeTimer: 0,
            lastBody: "",
            createBodyUpgrades: function (a, b) {
              if (Ya.currentBodyUpgrades) {
                Ya.currentBodyUpgrades.remove();
              }
              let d = {
                div: document.createElement("div"),
                buttons: {},
                remove: function () {
                  d.div[c].right = "-450px";
                  d.div[c].pointerEvents = "none";
                  if (Ya.currentBodyUpgrades === d) {
                    Ya.currentBodyUpgrades = false;
                  }
                  setTimeout(function () {
                    d.div.remove();
                    let a = Ya.upgradeList.indexOf(d);
                    if (a >= 0) {
                      Ya.upgradeList.splice(a, 1);
                    }
                  }, 1000);
                },
                label: b
              };
              Ya.currentBodyUpgrades = d;
              d.div.className = "bodyUpgrades";
              let rowLength = Math.min(3, a.length)
              for (let f = 0, g = a.length; f < g; f++) {
                let b = a[f];
                let g = d.buttons[b] = Ya.createUpgradeBox("node", b, b);
                let col = f % rowLength;
                let row = Math.floor(f / rowLength);
                g.box[c].transform = "translate(50%, 50%)";
                g.box[c].right = 70 + col * 140 + "px";
                g.box[c].bottom = 70 + row * 140 + "px";
                g.box[c].background = Ua.rgb(Ua.polygonColors[f]);
                d.div[pa](g.box);
                g.box[oa]("click", function () {
                  if (la.me) {
                    ma(w[G], ["upgradeBody", b]);
                    Ya.bodyUpgradeTimer = performance.now();
                    Ya.lastBody = la.me.body;
                  }
                  d.remove();
                });
                let q = Ya.createIgnore();
                q.box[c].transform = "translate(50%, 50%)";
                q.box[c].right = 70 + "px";
                q.box[c].bottom = (70 + (row + 1) * 140) - 30 + "px";
                q.box[c].background = Ua.rgb({r: 173, g: 173, b: 173});
                q.box[oa]("click", function() {
                  d.div[c].right = "-450px";
                });
                d.div[pa](q.box);
              }
              setTimeout(function () {
                d.div[c].right = "10px";
              }, 100);
              overlay1[pa](d.div);
              Ya.upgradeList.push(d);
            }
          };
          window.page = Ya;
          let Za = Qa.gameCanvas;
          for (let a = 1; a <= 8; a++) {
            let b = a <= 4 ? true : false;
            let d = b ? "right" : "left";
            let f = document.createElement("div");
            f.className = "statBar" + (b ? "Left" : "Right");
            f[c].bottom = (a - (b ? 1 : 5)) * 35 + "px";
            let g = document.createElement("div");
            g.className = "statBarInner";
            g[c][b ? "left" : "right"] = "5px";
            f[pa](g);
            let h = document.createElement("div");
            h.className = "statBarSlide";
            h[c][d] = "100%";
            g[pa](h);
            let i = document.createElement("div");
            i.className = "statBarSlide2";
            i[c][d] = "100%";
            g[pa](i);
            let j = document.createElement("center");
            j.className = "statBarText";
            j.textContent = ["Bullet Penetration", "Bullet Speed", "Bullet Damage", "Reload", "Movement Speed", "Body Damage", "Health Regeneration", "Max Health"][a - 1];
            g[pa](j);
            let k = document.createElement("div");
            k.className = "statButton";
            k[c][d] = "5px";
            let l = document.createElement("div");
            l.textContent = "+";
            l.className = "statButtonInner";
            k.appendChild(l);
            let m = a - 1;
            let n = Ua.polygonColors[[2, 0, 4, 1][a % 4]];
            h[c].background = Ua.rgb(n);
            i[c].background = Ua.rgb(n, 0.2);
            k[oa]("click", function (a) {
              Y(m);
            });
            f[pa](k);
            (b ? statUpgradesLeft : statUpgradesRight)[pa](f);
            Ya.statBars.push(function (a) {
              i[c][d] = h[c][d] = (1 - a / 15) * 100 + "%";
            });
            Ya.statBarButtons.push(function (a) {
              k.className = a ? "statButton" : "statButtonDisabled";
            });
          }
          const $a = function (a) {
            return a.isTrusted && a instanceof Event && !new Event({
              isTrusted: true
            }).isTrusted;
          };
          respawnContinue[oa]("click", function (a) {
            if (!$a(a)) {
              return;
            }
            respawnPanel[c].top = "-100%";
            panel[c].opacity = 1;
            Z();
            setTimeout(function () {
              Ua.lastTank = false;
            }, 500);
            document.getElementById("-2")[c].bottom = "120px";
          });
          disconnectReload[oa]("click", function (a) {
            if (!$a(a)) {
              return;
            }
            location.reload();
          });
          hudOpacity[oa]("input", function (a) {
            if (!$a(a)) {
              return;
            }
            let b = hudOpacity.value;
            hudOpacityDisplay.textContent = "HUD Opacity: " + b + "%";
            overlay1[c].opacity = Ua.hudOpacity = b * 0.01;
          });
          qualityDisplay.textContent = "Render Quality: " + (quality.value = Math.round(Ua.quality * 100)) + "%";
          quality[oa]("input", function (a) {
            if (!$a(a)) {
              return;
            }
            let b = quality.value;
            qualityDisplay.textContent = "Render Quality: " + b + "%";
            Ua.quality = b * 0.01;
            Ua.resize();
          });
          particlesDisplay.textContent = "Particles: " + (particles.value = Math.round(Ua.particles * 100)) + "%";
          particles[oa]("input", function (a) {
            if (!$a(a)) {
              return;
            }
            let b = particles.value;
            particlesDisplay.textContent = "Particles: " + b + "%";
            Ua.particles = b * 0.01;
          });
          serverSelectLeftOuter[oa]("click", function (a) {
            if (!$a(a)) {
              return;
            }
            Ua.serverSelectSlide.sLeft();
          });
          serverSelectRightOuter[oa]("click", function (a) {
            if (!$a(a)) {
              return;
            }
            Ua.serverSelectSlide.sRight();
          });
          playButton[oa]("click", function (a) {
            if (!$a(a)) {
              return;
            }
            _a();
          });
          const _a = function () {
            if (Ya.state.inGame === false && Ya.state.sentConnecting === false) {
              if (l) {
                document.documentElement.requestFullscreen();
              }
              panel[c].backdropFilter = "none";
              Ua.reset();
              Xa.reset();
              Ja.autoFire = false;
              Ja.autoSpin = false;
              Ja.passive = false;
              Ua.typing = false;
              panel[c].opacity = 0;
              Ya.setOverlay(1, "Connecting");
              X(true);
              Z();
              setTimeout(function () {
                if (X() && !C) {
                  Ha = function () {};
                  w[G].close();
                  Ya.setOverlay(0);
                } else {
                  let a = Ua.serverSelectSlide.name;
                  if (a) {
                    f = false;
                    L = false;
                    ma(w[G], ["joinGame", [(b.value || "").slice(0, 50), a]]);
                  }
                }
              }, 500);
            }
          };
          b.value = localStorage.username || "";
          b[oa]("input", function () {
            localStorage.username = b.value;
          });
          window[oa]("resize", Ua.resize);
          document[oa]("keydown", Ja.keydown);
          document[oa]("keyup", Ja.keyup);
          document[oa]("mousemove", Ja.mousemove);
          document[oa]("mousedown", Ja.mousedown);
          document[oa]("wheel", Ja.wheel);
          document[oa]("mouseup", Ja.mouseup);
          window.oncontextmenu = function (a) {
            if (!a.target.allowContextMenu) {
              return false;
            }
          };
          fetch("changelog").then(a => a.text()).then(a => {
            let b = [];
            let d = a.split("\n");
            let f = false;
            for (let c = 0, g = d.length; c < g; c++) {
              let a = d[c];
              if (a.startsWith("BETA")) {
                if (f) {
                  b.push(f);
                }
                f = {
                  title: a,
                  contents: []
                };
              } else if (f && a[0] === "-") {
                if (a[1] === "-") {
                  f.contents.push({
                    indent: 1,
                    text: a.slice(2)
                  });
                } else {
                  f.contents.push({
                    indent: 0,
                    text: a.slice(1)
                  });
                }
              }
            }
            if (f) {
              b.push(f);
            }
            let g = b[0];
            let h = "<div class=\"radiantColor\" style=\"line-height:140%;\">CHANGELOG - " + g.title + "</div>";
            for (let b = 0, c = Math.min(5, g.contents.length); b < c; b++) {
              let a = g.contents[b];
              h += "<div style=\"line-height:140%;margin-left:" + a.indent * 50 + "px;\">- " + a.text + "</div>";
            }
            h += "<div style=\"line-height:140%;margin-left:20px;\">...<span style=\"margin-left:20px;\"></span>...<span style=\"margin-left:20px;\"></span>...<span style=\"margin-left:20px;\"></span>...<span style=\"margin-left:20px;\"></span>...<span style=\"margin-left:20px;\"></span>...<span style=\"margin-left:20px;\"></span>...<span style=\"margin-left:20px;\"></span>...<span style=\"margin-left:20px;\"></span>...</div>";
            changelog.innerHTML = h;
            h = "";
            for (let c = 0, d = b.length; c < d; c++) {
              let a = b[c];
              h += "<div class=\"radiantColor\" style=\"line-height:210%;font-weight:600;\">" + a.title + "</div>";
              for (let b = 0, c = a.contents.length; b < c; b++) {
                let c = a.contents[b];
                h += "<div style=\"line-height:140%;margin-left:" + (50 + c.indent * 50) + "px;\">- " + c.text + "</div>";
              }
              if (c < d - 1) {
                h += "<hr>";
              }
            }
            changelogContent.innerHTML = h;
            (function (a) {
              let b = document.getElementById("creditsContent2");
              let c = document.getElementById("tipsContent").innerHTML;
              b.innerHTML = a;
              window.b = function (d) {
                b.innerHTML = d ? c : a;
              };
            })(h.replaceAll("50px;", "25px;").replaceAll("100px;", "50px;"));
            let i = document.createElement("div");
            i[c].lineHeight = "200%";
            i.textContent = "you can view the full changelog ";
            let j = document.createElement("span");
            j.className = "link";
            j.textContent = "here";
            i[pa](j);
            j[oa]("click", function (a) {
              if (!$a(a)) {
                return;
              }
              Ya.openChangelog();
            });
            changelog[pa](i);
          });
          changelogBack[oa]("click", function (a) {
            if (!$a(a)) {
              return;
            }
            changelogFull[c].top = "-100%";
            changelogDark[c].opacity = 0;
            changelogDark[c].pointerEvents = "none";
          });
          accountBack[oa]("click", function (a) {
            if (!$a(a)) {
              return;
            }
            accountFull[c].top = "-100%";
            accountDark[c].opacity = 0;
            accountDark[c].pointerEvents = "none";
          });
          tipsBack[oa]("click", function (a) {
            if (!$a(a)) {
              return;
            }
            tips[c].top = "-100%";
            tipsDark[c].opacity = 0;
            tipsDark[c].pointerEvents = "none";
          });
          window[oa]("beforeunload", function (a) {
            if (la.me) {
              a.preventDefault();
              return true;
            } else {
              return null;
            }
          }, true);
          contactSubmit[oa]("click", function (a) {
            if (!$a(a)) {
              return;
            }
            contactContent.value = "";
            contact[c].top = "-100%";
            contactDark[c].opacity = 0;
            contactDark[c].pointerEvents = "none";
          });
          contactCancel[oa]("click", function (a) {
            if (!$a(a)) {
              return;
            }
            contactContent.value = "";
            contact[c].top = "-100%";
            contactDark[c].opacity = 0;
            contactDark[c].pointerEvents = "none";
          });
          la.grid.generate();
          setInterval(la.grid.generate, 15000);
          Ua.resize();
          setTimeout(function () {
            document.body[c].visibility = "visible";
            document.body[c].opacity = 1;
            Ga = performance.now() + 3000;
          }, 1000);
          let ab = false;
          if (Ua.tankEditor) {
            let a = document.getElementById("tankEditor");
            a[c].visibility = "visible";
            let b = document.createElement("canvas");
            b.allowContextMenu = true;
            b.width = b.height = 1000;
            Ua[c](b, {
              width: "500px",
              height: "500px",
              position: "absolute",
              top: "0",
              left: "0",
              cursor: "crosshair"
            });
            const d = {
              lx: 0,
              ly: 0,
              x: 0,
              y: 0,
              active: false
            };
            const f = document.createElement("div");
            f.className = "tankEditorInput";
            f[c].position = "absolute";
            f[c].transform = "translate(10px, 0)";
            f[c].zIndex = 999;
            f[c].pointerEvents = "none";
            f[c].paddingLeft = f[c].paddingRight = "5px";
            f[c].opacity = 0;
            f[c].transition = "opacity 0.1s ease";
            f[c].fontFamily = "monospace";
            a[pa](f);
            b[oa]("wheel", function (a) {
              if (!$a(a)) {
                return;
              }
              if (true) {
                let b = a[qa] * 0.01;
                E += b;
                let c = 10;
                if (E < -4) {
                  E = -4;
                }
                F = Math.pow(1.5, E);
                if (F > c) {
                  F = c;
                  E = Math.log(F) / Math.log(1.5);
                }
                I[2] = true;
              }
            });
            document[oa]("mousemove", function (a) {
              if (!$a(a)) {
                return;
              }
              d.x = a.clientX * Ua._scale;
              d.y = a.clientY * Ua._scale;
              f[c].left = d.x + "px";
              f[c].top = d.y + "px";
              let b = a.target;
              if (b.tooltip) {
                f.textContent = b.tooltip;
                f[c].opacity = 1;
              } else {
                f[c].opacity = 0;
              }
            });
            b[oa]("mousedown", function (a) {
              if (!$a(a)) {
                return;
              }
              if (a.button === 0) {
                d.active = true;
                d.lx = d.x;
                d.ly = d.y;
              }
            });
            document[oa]("mouseup", function (a) {
              if (!$a(a)) {
                return;
              }
              d.active = false;
            });
            a[pa](b);
            const g = document.createElement("button");
            g.textContent = "reset view";
            Ua[c](g, {
              position: "absolute",
              top: "505px",
              left: "5px",
              width: "242px"
            });
            g.className = "tankEditorButton";
            g.tooltip = "Reset the camera position and zoom";
            let h = function () {
              I[2] = false;
              r = s = 0;
              E = 0;
              F = 1;
              y = 1;
            };
            g[oa]("click", function (a) {
              if (!$a(a)) {
                return;
              }
              h();
            });
            const i = document.createElement("button");
            i.textContent = "clear selection";
            Ua[c](i, {
              position: "absolute",
              top: "505px",
              left: "257px",
              width: "242px"
            });
            i.className = "tankEditorButton";
            i.tooltip = "Clears selected item";
            let j = function () {
              ca = false;
              da = false;
              ea = false;
              U[c].visibility = "hidden";
              V[c].visibility = "hidden";
              W[c].visibility = "hidden";
              $();
              _();
              aa();
              ba();
            };
            i[oa]("click", function (a) {
              if (!$a(a)) {
                return;
              }
              j();
            });
            const k = document.createElement("button");
            k.textContent = "toggle passive";
            Ua[c](k, {
              position: "absolute",
              top: "550px",
              left: "5px",
              width: "242px"
            });
            k.className = "tankEditorButton";
            k.tooltip = "Toggles whether tank is rendered on passive or not";
            k[oa]("click", function (a) {
              if (!$a(a)) {
                return;
              }
              ha.passive = ha.passive ? false : true;
            });
            const l = document.createElement("button");
            l.textContent = "toggle background";
            Ua[c](l, {
              position: "absolute",
              top: "550px",
              left: "257px",
              width: "242px"
            });
            let m = true;
            l.className = "tankEditorButton";
            l.tooltip = "Toggles whether background is drawn or not";
            l[oa]("click", function (a) {
              if (!$a(a)) {
                return;
              }
              m = m ? false : true;
            });
            const n = document.createElement("button");
            n.textContent = "export weapon";
            Ua[c](n, {
              position: "absolute",
              top: "595px",
              left: "5px",
              width: "242px"
            });
            n.className = "tankEditorButton";
            n.tooltip = "Exports tank weapon code";
            n[oa]("click", function (a) {
              if (!$a(a)) {
                return;
              }
              let b = {
                cameraSizeMultiplier: ha.weaponCameraSize || 1,
                barrels: ha.barrels,
                weaponTurrets: ha.weaponTurrets,
                weaponVisualElements: ha.weaponVisualElements || []
              };
              if (ha.renderBody) {
                b.renderBody = ha.renderBody;
              }
              navigator.clipboard.writeText(JSON.stringify(b));
              setTimeout(function () {
                alert("Weapon code exported to clipboard");
              }, 100);
            });
            const p = document.createElement("button");
            p.textContent = "export body";
            Ua[c](p, {
              position: "absolute",
              top: "595px",
              left: "257px",
              width: "242px"
            });
            p.className = "tankEditorButton";
            p.tooltip = "Exports tank body code";
            p[oa]("click", function (a) {
              if (!$a(a)) {
                return;
              }
              let b = {
                cameraSizeMultiplier: ha.bodyCameraSize || 1,
                maxHealth: ha.maxHealth,
                bodyDamage: ha.bodyDamage,
                movementSpeed: ha.movementSpeed,
                sides: ha.sides,
                turrets: ha.turrets,
                auras: ha.auras,
                size: ha.bodySize || 1,
                visualElements: ha.visualElements || []
              };
              if (ha.celestial) {
                b.celestial = true;
              }
              if (ha.outerSides >= 0 && ha.outerSize > 0) {
                b.outerSides = ha.outerSides;
                b.outerSize = ha.outerSize;
              }
              navigator.clipboard.writeText(JSON.stringify(b));
              setTimeout(function () {
                alert("Body code exported to clipboard");
              }, 100);
            });
            const q = document.createElement("button");
            q.textContent = "import weapon";
            Ua[c](q, {
              position: "absolute",
              top: "640px",
              left: "5px",
              width: "242px"
            });
            q.className = "tankEditorButton";
            q.tooltip = "Import a weapon using a code<br>Or type the name of a weapon";
            q[oa]("click", function (a) {
              if (!$a(a)) {
                return;
              }
              try {
                let a = prompt("Enter weapon code:");
                let b = a in S.weapons ? JSON.parse(JSON.stringify(S.weapons[a])) : JSON.parse(a);
                ha.weaponCameraSize = b.cameraSizeMultiplier || 1;
                x.set(ha.weaponCameraSize);
                ha.barrels = b.barrels;
                ha.weaponTurrets = b.weaponTurrets;
                ha.weaponVisualElements = b.weaponVisualElements;
                j();
              } catch (a) {
                console.log(a);
              }
            });
            const t = document.createElement("button");
            t.textContent = "import body";
            Ua[c](t, {
              position: "absolute",
              top: "640px",
              left: "257px",
              width: "242px"
            });
            t.className = "tankEditorButton";
            t.tooltip = "Import a body using a code<br>Or type the name of a body";
            t[oa]("click", function (a) {
              if (!$a(a)) {
                return;
              }
              try {
                let a = prompt("Enter body code:");
                let b = a in S.bodies ? JSON.parse(JSON.stringify(S.bodies[a])) : JSON.parse(a);
                ha.bodyCameraSize = b.cameraSizeMultiplier || 1;
                ha.bodyDamage = b.bodyDamage;
                ha.maxHealth = b.maxHealth;
                ha.movementSpeed = b.movementSpeed;
                ha.sides = b.sides;
                ha.outerSides = b.outerSides;
                ha.outerSize = b.outerSize;
                ha.turrets = b.turrets;
                ha.auras = b.auras;
                ha.visualElements = b.visualElements;
                ha.cameraSize = b.cameraSizeMultiplier;
                ha.bodySize = b.size || 1;
                D.set(ha.movementSpeed);
                z.set(ha.sides);
                G.set(ha.maxHealth);
                bodyCameraSize.set(ha.cameraSize);
                H.set(ha.bodyDamage);
                J.set(ha.bodySize);
                if (ha.outerSides >= 0 && ha.outerSize > 0) {
                  B.set(ha.outerSides);
                  C.set(ha.outerSize);
                } else {
                  B.set(false, "");
                  C.set(false, "");
                }
                j();
              } catch (a) {
                console.log(a);
              }
            });
            const u = function (a, b, d, f, g, h) {
              const i = document.createElement("div");
              const j = document.createElement("span");
              j[c].color = "rgb(100, 100, 100)";
              j[c].fontFamily = "monospace";
              j.textContent = a;
              const k = document.createElement("input");
              k.className = "tankEditorInput";
              k[c].fontFamily = "monospace";
              k[c].marginLeft = "5px";
              k[c].paddingLeft = k[c].paddingRight = "5px";
              k.placeholder = b;
              k.tooltip = h;
              k.value = g;
              k[c].width = "calc(100% - 30px)";
              i[pa](j);
              i[pa](k);
              let l = {
                value: g
              };
              i[c].marginBottom = "10px";
              k[oa]("input", function (a) {
                d(a, k, l);
              });
              k[oa]("blur", function (a) {
                f(a, k, l);
              });
              i.set = function (a) {
                l.value = a;
                k.value = arguments.length > 1 ? arguments[1] : a;
              };
              return i;
            };
            const v = function (a, b, d) {
              let f = document.createElement("button");
              f.className = "tankEditorButton";
              f.textContent = a;
              f[c].fontFamily = "monospace";
              f[c].width = "calc(100% - 10px)";
              f.tooltip = b;
              f[c].marginLeft = "5px";
              f[c].marginBottom = f[c].marginTop = "10px";
              f[oa]("click", d);
              return f;
            };
            a[pa](Ua[c](u("[visual] Radiant:", "radiant", function (a, b, c) {
              let d = parseInt(b.value);
              if (d >= 0 || d <= 0) {
                if (d > 100) {
                  d = 100;
                } else if (d < -100) {
                  d = -100;
                }
                ha.radiant = c.value = d;
              }
            }, function (a, b, c) {
              let d = parseInt(b.value);
              if (d >= 0 || d <= 0) {
                if (d > 100) {
                  d = 100;
                } else if (d < -100) {
                  d = -100;
                }
                b.value = c.value = ha.radiant = d;
              } else {
                b.value = c.value = ha.radiant;
              }
            }, 0, "This won't export in the tank code<br>It will only affect how it is rendered here"), {
              position: "absolute",
              top: "700px",
              left: "5px"
            }));
            a[pa](Ua[c](u("[visual] Size:", "size", function (a, b, c) {
              let d = parseInt(b.value);
              if (d >= 0) {
                if (d > 1000) {
                  d = 1000;
                }
                ia = c.value = d;
              }
            }, function (a, b, c) {
              let d = parseInt(b.value);
              if (d >= 0) {
                if (d > 1000) {
                  d = 1000;
                }
                b.value = c.value = ia = d;
              } else {
                b.value = c.value = ia;
              }
            }, 50, "This won't export in the tank code<br>It will only affect how it is rendered here"), {
              position: "absolute",
              top: "770px",
              left: "5px"
            }));
            a[pa](Ua[c](u("[visual] Color (team id):", "team id", function (a, b, c) {
              let d = parseInt(b.value);
              if (d >= 0 && Ua.teamColors[d]) {
                c.value = ha.team = d;
                ha.color = Ua.teamColors[d];
              }
            }, function (a, b, c) {
              let d = parseInt(b.value);
              if (Ua.teamColors[d]) {
                b.value = c.value = ha.team = d;
                ha.color = Ua.teamColors[d];
              } else {
                b.value = c.value = ha.team;
              }
            }, 0, "This won't export in the tank code<br>It will only affect how it is rendered here"), {
              position: "absolute",
              top: "840px",
              left: "5px"
            }));
            a[pa](Ua[c](u("[visual] Angle:", "number", function (a, b, c) {
              let d = Math.round(parseFloat(b.value) * 10) * Math.PI / 1800 % (Math.PI * 2);
              if (d >= 0 || d <= 0) {
                c.value = ha.d = d;
              }
            }, function (a, b, c) {
              let d = Math.round(parseFloat(b.value) * 10) * Math.PI / 1800 % (Math.PI * 2);
              if (d >= 0 || d <= 0) {
                c.value = ha.d = d;
              } else {
                c.value = ha.d;
              }
              b.value = Math.round(c.value * 1800 / Math.PI) / 10;
            }, 0, "This won't export in the tank code<br>It will only affect how it is rendered here"), {
              position: "absolute",
              top: "910px",
              left: "5px"
            }));
            const w = document.createElement("div");
            a[pa](Ua[c](w, {
              position: "absolute",
              top: "5px",
              left: "505px",
              width: "300px",
              height: "calc(100% - 10px)",
              overflowY: "scroll",
              overflowX: "hidden"
            }));
            let x;
            w[pa](x = u("[weapon] Camera Size:", "number", function (a, b, c) {
              let d = parseFloat(b.value);
              if (d > 0) {
                if (d > 100) {
                  d = 100;
                }
                ha.weaponCameraSize = c.value = d;
              }
            }, function (a, b, c) {
              let d = parseFloat(b.value);
              if (d > 0) {
                if (d > 100) {
                  d = 100;
                }
                b.value = c.value = ha.weaponCameraSize = d;
              } else {
                b.value = c.value = ha.weaponCameraSize;
              }
            }, 1, "How far this weapon can see"));
            let y;
            w[pa](bodyCameraSize = u("[body] Camera Size:", "number", function (a, b, c) {
              let d = parseFloat(b.value);
              if (d > 0) {
                if (d > 100) {
                  d = 100;
                }
                ha.bodyCameraSize = c.value = d;
              }
            }, function (a, b, c) {
              let d = parseFloat(b.value);
              if (d > 0) {
                if (d > 100) {
                  d = 100;
                }
                b.value = c.value = ha.bodyCameraSize = d;
              } else {
                b.value = c.value = ha.bodyCameraSize;
              }
            }, 1, "How far this body can see"));
            let z;
            w[pa](z = u("[body] Sides:", "sides", function (a, b, c) {
              let d = parseInt(b.value);
              if (d >= 0 || d <= 0) {
                if (d > 100) {
                  d = 100;
                } else if (d < 0) {
                  d = 0;
                }
                ha.sides = c.value = d;
              }
            }, function (a, b, c) {
              let d = parseInt(b.value);
              if (d >= 0 || d <= 0) {
                if (d > 100) {
                  d = 100;
                } else if (d < 0) {
                  d = 0;
                }
                b.value = c.value = ha.sides = d;
              } else {
                b.value = c.value = ha.sides;
              }
            }, 0, "Number of sides the body has<br>Set to 0 for circle<br>Set to 1 to not render<br>Use visual elements for custom bodies"));
            let B;
            w[pa](B = u("[body] Outer Sides:", "sides", function (a, b, c) {
              if (!b.value) {
                ha.outerSides = c.value = [][0];
              }
              let d = parseInt(b.value);
              if (d >= 0 || d <= 0) {
                if (d > 100) {
                  d = 100;
                } else if (d < 0) {
                  d = 0;
                }
                ha.outerSides = c.value = d;
              }
            }, function (a, b, c) {
              if (!b.value) {
                ha.outerSides = c.value = [][0];
              }
              let d = parseInt(b.value);
              if (d >= 0 || d <= 0) {
                if (d > 100) {
                  d = 100;
                } else if (d < 0) {
                  d = 0;
                }
                b.value = c.value = ha.outerSides = d;
              } else {
                b.value = c.value = ha.outerSides;
                if (!(ha.outerSides >= 0) && !(ha.outerSides <= 0)) {
                  ha.outerSides = c.value = [][0];
                }
              }
              if (c.value === [][0]) {
                b.value = "";
              }
            }, "", "Rendering for spike thing<br>Leave blank if you don't want"));
            let C;
            w[pa](C = u("[body] Outer Size:", "outer size", function (a, b, c) {
              if (!b.value) {
                ha.outerSize = c.value = [][0];
              }
              let d = parseFloat(b.value);
              if (d > 0) {
                if (d > 100) {
                  d = 100;
                }
                ha.outerSize = c.value = d;
              }
            }, function (a, b, c) {
              if (!b.value) {
                ha.outerSize = c.value = [][0];
              }
              let d = parseFloat(b.value);
              if (d >= 0 || d <= 0) {
                if (d > 100) {
                  d = 100;
                } else if (d < 0) {
                  d = 0;
                }
                b.value = c.value = ha.outerSize = d;
              } else {
                b.value = c.value = ha.outerSize;
                if (!(ha.outerSides > 0)) {
                  ha.outerSize = c.value = [][0];
                }
              }
              if (c.value === [][0]) {
                b.value = "";
              }
            }, "", "Rendering for spike thing<br>Leave blank if you don't want"));
            let D;
            w[pa](D = u("[body] Movement Speed:", "number", function (a, b, c) {
              let d = parseFloat(b.value);
              if (d >= 0) {
                if (d > 100) {
                  d = 100;
                }
                ha.movementSpeed = c.value = d;
              }
            }, function (a, b, c) {
              let d = parseFloat(b.value);
              if (d >= 0) {
                if (d > 100) {
                  d = 100;
                }
                b.value = c.value = ha.movementSpeed = d;
              } else {
                b.value = c.value = ha.movementSpeed;
              }
            }, 1, "How fast this body goes"));
            let G;
            w[pa](G = u("[body] Max Health:", "number", function (a, b, c) {
              let d = parseFloat(b.value);
              if (d >= 0) {
                if (d > 1000000) {
                  d = 1000000;
                }
                ha.maxHealth = c.value = d;
              }
            }, function (a, b, c) {
              let d = parseFloat(b.value);
              if (d >= 0) {
                if (d > 1000000) {
                  d = 1000000;
                }
                b.value = c.value = ha.maxHealth = d;
              } else {
                b.value = c.value = ha.maxHealth;
              }
            }, 1, "How much health this body has"));
            let H;
            w[pa](H = u("[body] Body Damage:", "number", function (a, b, c) {
              let d = parseFloat(b.value);
              if (d >= 0) {
                if (d > 1000000) {
                  d = 1000000;
                }
                ha.bodyDamage = c.value = d;
              }
            }, function (a, b, c) {
              let d = parseFloat(b.value);
              if (d >= 0) {
                if (d > 1000000) {
                  d = 1000000;
                }
                b.value = c.value = ha.bodyDamage = d;
              } else {
                b.value = c.value = ha.bodyDamage;
              }
            }, 1, "How much body damage this body does"));
            let J;
            w[pa](J = u("[body] Body Size:", "number", function (a, b, c) {
              let d = parseFloat(b.value);
              if (d >= 0) {
                if (d > 100) {
                  d = 100;
                }
                ha.bodySize = c.value = d;
              }
            }, function (a, b, c) {
              let d = parseFloat(b.value);
              if (d >= 0) {
                if (d > 100) {
                  d = 100;
                }
                b.value = c.value = ha.bodySize = d;
              } else {
                b.value = c.value = ha.bodySize;
              }
            }, 1, "How big this body is"));
            const K = function (a, b) {
              let d = document.createElement("span");
              d.textContent = a;
              d[c].fontFamily = "monospace";
              d[c].color = "rgb(100, 100, 100)";
              w[pa](d);
              if (b) {
                let a = document.createElement("button");
                a.className = "tankEditorButton";
                a.textContent = "+";
                a.tooltip = "Create";
                a[c].fontSize = "14px";
                a[c].marginLeft = "10px";
                a[c].fontWeight = 900;
                a[oa]("click", b);
                w[pa](a);
              }
              let f = document.createElement("div");
              f[c].borderLeft = "2px solid rgb(100, 100, 100)";
              f[c].marginBottom = f[c].marginLeft = "10px";
              w[pa](f);
              f.set = function (a, b, d) {
                f.innerHTML = "";
                for (let g = 0, h = a.length; g < h; g++) {
                  let i = a[g];
                  let j = document.createElement("div");
                  j.textContent = i[0];
                  j[c].fontFamily = "monospace";
                  j[c].marginBottom = "5px";
                  j[c].paddingLeft = "5px";
                  j[c].marginLeft = "3px";
                  j[c].color = "rgb(100, 100, 100)";
                  j.className = "tankEditorEntry";
                  if (g === b) {
                    j[c].background = "rgb(255, 255, 0)";
                  }
                  j[oa]("click", i[1]);
                  let k = document.createElement("div");
                  let l = document.createElement("div");
                  k.className = l.className = "tankEditorEntry";
                  k[c].fontFamily = l[c].fontFamily = "monospace";
                  k[c].pointerEvents = l[c].pointerEvents = "all";
                  k[c].paddingLeft = k[c].paddingRight = "15px";
                  k[c].background = "rgb(50, 200, 150)";
                  l[c].paddingLeft = l[c].paddingRight = "5px";
                  l[c].background = "rgb(150, 200, 50)";
                  k[oa]("click", function (a) {
                    a.stopImmediatePropagation();
                    if (g > 0 && d) {
                      d(g, 1);
                    }
                  });
                  l[oa]("click", function (a) {
                    a.stopImmediatePropagation();
                    if (g < h - 1 && d) {
                      d(g, -1);
                    }
                  });
                  k.textContent = "UP";
                  k[c].marginRight = "5px";
                  l.textContent = "DOWN";
                  k[c].float = l[c].float = "right";
                  j[pa](l);
                  j[pa](k);
                  f[pa](j);
                }
              };
              f.set([["a"], ["b"], ["c"]]);
              return f;
            };
            const L = {};
            const M = function (a, b, c, d, f, g, h, i) {
              let j = u(a, b, function (a, b, g) {
                let h = c(b.value) || {};
                if (h.ok) {
                  f(h.value);
                  g.value = d();
                }
              }, function (a, b, g) {
                let h = c(b.value) || {};
                if (h.ok) {
                  f(h.value);
                }
                b.value = g.value = d();
              }, g, h);
              j.get = function () {
                j.set(d());
              };
              if (i in L) {
                L[i + "2"] = j;
              } else {
                L[i] = j;
              }
              return j;
            };
            const N = K("[weapon] Barrels:", function () {
              let a = {
                ...S.weapons.mono.barrels[0]
              };
              ha.barrels.push(a);
              X(a);
              $();
            });
            const O = K("[weapon] Weapon Turrets:", function () {
              let a = {
                ...S.bodies.sentry.turrets[0]
              };
              a.barrels = [{
                ...a.barrels[0]
              }];
              a.y = -1;
              ha.weaponTurrets.push(a);
              Y(a);
              _();
            });
            const P = K("[body] Turrets:", function () {
              let a = {
                ...S.bodies.sentry.turrets[0]
              };
              a.barrels = [{
                ...a.barrels[0]
              }];
              ha.turrets.push(a);
              Y(a);
              aa();
            });
            const Q = K("[body] Auras:", function () {
              let a = {
                ...S.bodies.hearth.auras[0]
              };
              ha.auras.push(a);
              Z(a);
              ba();
            });
            const R = K("[body] Visual Elements:");
            const T = K("[weapon] Weapon Visual Elements:");
            const U = document.createElement("div");
            const V = document.createElement("div");
            const W = document.createElement("div");
            const X = function (a) {
              j();
              U[c].visibility = "visible";
              ca = a;
              for (let b in L) {
                if (b.startsWith("barrel")) {
                  L[b].get();
                }
              }
            };
            const Y = function (a) {
              j();
              V[c].visibility = "visible";
              da = a;
              for (let b in L) {
                if (b.startsWith("turret")) {
                  L[b].get();
                }
              }
            };
            const Z = function (a) {
              j();
              W[c].visibility = "visible";
              ea = a;
              for (let b in L) {
                if (b.startsWith("aura")) {
                  L[b].get();
                }
              }
            };
            const $ = function () {
              let a = [];
              let b = ["Cannon", "Trap Launcher", "Drone Spawner", "Custom Trap Launcher", "Minion Spawner", "Rocket Launcher", "Player Spawner", "Polyp Spawner", "Polygon Spawner", "Nothing Barrel"];
              let c;
              for (let d = 0, f = ha.barrels.length; d < f; d++) {
                let g = ha.barrels[d];
                a.push(["" + b[g.type], function () {
                  X(g);
                  $();
                }]);
                if (g === ca) {
                  c = f - d - 1;
                }
              }
              N.set(a.reverse(), c, function (a, b) {
                a = ha.barrels.length - a - 1;
                let c = ha.barrels.splice(a, 1)[0];
                ha.barrels.splice(a + b, 0, c);
                $();
              });
            };
            const _ = function () {
              let a = [];
              let b;
              for (let c = 0, d = ha.weaponTurrets.length; c < d; c++) {
                let f = ha.weaponTurrets[c];
                a.push(["WeaponTurret", function () {
                  Y(f);
                  _();
                }]);
                if (f === da) {
                  b = d - c - 1;
                }
              }
              O.set(a.reverse(), b, function (a, b) {
                a = ha.weaponTurrets.length - a - 1;
                let c = ha.weaponTurrets.splice(a, 1)[0];
                ha.weaponTurrets.splice(a + b, 0, c);
                _();
              });
            };
            const aa = function () {
              let a = [];
              let b;
              for (let c = 0, d = ha.turrets.length; c < d; c++) {
                let f = ha.turrets[c];
                a.push(["Turret", function () {
                  Y(f);
                  aa();
                }]);
                if (f === da) {
                  b = d - c - 1;
                }
              }
              P.set(a.reverse(), b, function (a, b) {
                a = ha.turrets.length - a - 1;
                let c = ha.turrets.splice(a, 1)[0];
                ha.turrets.splice(a + b, 0, c);
                aa();
              });
            };
            const ba = function () {
              let a = [];
              let b;
              for (let c = 0, d = ha.auras.length; c < d; c++) {
                let f = ha.auras[c];
                a.push(["" + ["Damaging Aura", "Healing Aura", "Accelerating Aura", "Cosmetic Aura"][f.type], function () {
                  Z(f);
                  ba();
                }]);
                if (f === ea) {
                  b = d - c - 1;
                }
              }
              Q.set(a.reverse(), b, function (a, b) {
                a = ha.auras.length - a - 1;
                let c = ha.auras.splice(a, 1)[0];
                ha.auras.splice(a + b, 0, c);
                ba();
              });
            };
            a[c].fontFamily = "monospace";
            a[pa](Ua[c](U, {
              position: "absolute",
              top: "5px",
              left: "810px",
              width: "300px",
              height: "calc(100% - 10px)",
              overflowY: "scroll",
              overflowX: "hidden"
            }));
            a[pa](Ua[c](V, {
              position: "absolute",
              top: "5px",
              left: "810px",
              width: "300px",
              height: "calc(100% - 10px)",
              overflowY: "scroll",
              overflowX: "hidden"
            }));
            a[pa](Ua[c](W, {
              position: "absolute",
              top: "5px",
              left: "810px",
              width: "300px",
              height: "calc(100% - 10px)",
              overflowY: "scroll",
              overflowX: "hidden"
            }));
            let ca = false;
            let da = false;
            let ea = false;
            U[c].visibility = "hidden";
            V[c].visibility = "hidden";
            W[c].visibility = "hidden";
            U[pa](M("[barrel] Width", "number", function (a) {
              let b = parseFloat(a);
              if (b > 0 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ca.width;
            }, function (a) {
              ca.width = a;
            }, 1, "Width of barrel", "barrelWidth"));
            U[pa](M("[barrel] Height", "number", function (a) {
              let b = parseFloat(a);
              if (b > 0 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ca.height;
            }, function (a) {
              ca.height = a;
            }, 1, "Height of barrel", "barrelHeight"));
            U[pa](M("[barrel] offsetX", "number", function (a) {
              let b = parseFloat(a);
              if (b >= -100 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ca.x;
            }, function (a) {
              ca.x = a;
            }, 0, "X offset of barrel", "barrelX"));
            U[pa](M("[barrel] offsetY", "number", function (a) {
              let b = parseFloat(a);
              if (b >= -100 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return -ca.y;
            }, function (a, b) {
              ca.y = -a;
            }, 0, "Y offset of barrel", "barrelY"));
            U[pa](M("[barrel] angle", "number", function (a) {
              let b = parseFloat(a);
              if (b >= 0 || b <= 0) {
                b = b % 360;
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return Math.round(ca.d * 1800 / Math.PI) / 10;
            }, function (a) {
              ca.d = Math.round(a * 10) * Math.PI / 1800;
            }, 0, "direction barrel points", "barrelD"));
            U[pa](M("[barrel] type", "number", function (a) {
              let b = parseInt(a);
              if (b >= 0 && b <= 9) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ca.type;
            }, function (a, b) {
              ca.type = a;
              $();
              X(ca);
            }, 0, "Type of barrel<br>0 = Cannon<br>1 = Trap Launcher<br>2 = Drone Spawner<br>3 = Custom Trap Launcher<br>4 = Minion Spawner<br>5 = Rocket Launcher<br>6 = Player Spawner<br>7 = Polyp Spawner<br>8 = Polygon Spawner<br>9 = Nothing Barrel", "barrelType"));
            U[pa](M("[barrel] visual type", "number", function (a) {
              if (a === "") {
                return {
                  ok: true,
                  value: ""
                };
              }
              let b = parseInt(a);
              if (b >= 0 && b <= 8) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              if (ca.visualType >= 0) {
                return ca.visualType;
              } else {
                delete ca.visualType;
                return "";
              }
            }, function (a, b) {
              if (a >= 0 && a !== "") {
                ca.visualType = a;
              } else {
                delete ca.visualType;
              }
            }, 0, "Make your barrel look like something else", "barrelVisualType"));
            U[pa](M("[barrel] custom barrel", "code", function (a) {
              if (a === "") {
                return {
                  ok: true,
                  value: ""
                };
              }
              try {
                let b = JSON.parse(a);
                if (b && Array.isArray(b)) {
                  return {
                    ok: true,
                    value: b
                  };
                }
              } catch (a) {}
            }, function () {
              if (ca.customBarrel && Array.isArray(ca.customBarrel)) {
                return JSON.stringify(ca.customBarrel);
              } else {
                delete ca.customBarrel;
                return "";
              }
            }, function (a, b) {
              if (a && Array.isArray(a) && a !== "") {
                ca.customBarrel = a;
              } else {
                delete ca.customBarrel;
              }
            }, 0, "Make your barrel look like anything you want<br>Provide an object with property points<br>It should be a list of lists of points", "barrelCustom"));
            U[pa](M("[barrel] color", "hover for formats", function (a) {
              if (a === "") {
                a = "barrel";
              }
              let b = fa(a);
              if (b) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              let a = ca.color;
              if (a === "radiant" || a === "inherit" || a === "spike" || a === "barrel") {
                return a;
              } else if (a) {
                return Ua.rgb(a);
              } else {
                return "barrel";
              }
            }, function (a) {
              ca.color = fa(a);
            }, 0, "What color the barrel is<br>rgb(*, *, *)<br>#******<br>#***<br>inherit<br>barrel<br>spike<br>radiant", "barrelColor"));
            U[pa](M("[barrel] flash color", "see above", function (a) {
              if (a === "") {
                return {
                  ok: true,
                  value: [][0]
                };
              }
              let b = fa(a);
              if (b) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              let a = ca.flashColor;
              if (a === "radiant" || a === "inherit" || a === "spike" || a === "barrel") {
                return a;
              } else if (a) {
                return Ua.rgb(a);
              } else {
                return "";
              }
            }, function (a) {
              if (a) {
                ca.flashColor = fa(a);
              } else {
                delete ca.flashColor;
              }
            }, 0, "Enter a color to have it flash between the two specified colors", "barrelFlashColor"));
            U[pa](M("[barrel] color average", "number", function (a) {
              if (a === "") {
                return [][0];
              }
              let b = parseFloat(a);
              if (b >= 0) {
                if (b >= 1) {
                  b = [][0];
                }
                return {
                  ok: true,
                  value: b
                };
              } else if (b <= 0) {
                return {
                  ok: true,
                  value: 0
                };
              }
            }, function () {
              if (ca.colorAverage >= 0 && ca.colorAverage <= 1) {
                return ca.colorAverage;
              } else {
                return "";
              }
            }, function (a) {
              ca.colorAverage = a;
            }, 0, "Average the specified with the default barrel color<br>Leave blank for 1<br>0 = barrel color<br>1 = specified color", "barrelColorAverage"));
            U[pa](M("[barrel] reload", "number", function (a) {
              let b = parseFloat(a);
              if (b > 0 && b <= 10000) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ca.reload;
            }, function (a) {
              ca.reload = a;
            }, 0, "Reload time of barrel", "barrelReload"));
            U[pa](M("[barrel] firing delay", "number", function (a) {
              let b = parseFloat(a);
              if (b >= 0 && b < 1) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ca.delay;
            }, function (a) {
              ca.delay = a;
            }, 0, "Portion of reload time to wait before firing", "barrelDelay"));
            U[pa](M("[barrel] bullet size", "number", function (a) {
              let b = parseFloat(a);
              if (b > 0 && b <= 1000) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              if (ca.size > 0) {
                return ca.size;
              } else {
                return 1;
              }
            }, function (a) {
              ca.size = a;
            }, 0, "Size of bullets", "barrelBulletSize"));
            U[pa](M("[barrel] bullet damage", "number", function (a) {
              let b = parseFloat(a);
              if (b >= 0 && b <= 10000) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ca.damage;
            }, function (a) {
              ca.damage = a;
            }, 0, "Amount of damage that bullets do", "barrelBulletDamage"));
            U[pa](M("[barrel] bullet penetration", "number", function (a) {
              let b = parseFloat(a);
              if (b >= 0 && b <= 10000) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ca.penetration;
            }, function (a) {
              ca.penetration = a;
            }, 0, "Amount of penetration that bullets have", "barrelBulletPenetration"));
            U[pa](M("[barrel] bullet time", "number", function (a) {
              let b = parseFloat(a);
              if (b >= 0 && b <= 10000) {
                if (ca.type !== 0 && ca.type !== 1 && ca.type !== 3 && ca.type !== 5) {
                  b = "";
                }
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              if (ca.type === 0 || ca.type === 1 || ca.type === 3 || ca.type === 5) {
                if (ca.time >= 0) {
                  return ca.time;
                } else {
                  return ca.time = 1;
                }
              } else {
                return function () {
                  delete ca.time;
                  return "";
                }();
              }
            }, function (a) {
              if (ca.type === 0 || ca.type === 1 || ca.type === 3 || ca.type === 5) {
                ca.time = a;
              } else {
                delete ca.time;
              }
            }, 0, "How long the bullets exist for<br>Only accepts values for Cannons, Trap Launchers, Rocket Launchers, and Custom Trap Launchers", "barrelBulletTime"));
            U[pa](M("[barrel] bullet speed", "number", function (a) {
              let b = parseFloat(a);
              if (b >= -1000 && b <= 1000) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ca.speed;
            }, function (a) {
              ca.speed = a;
            }, 0, "How fast bullets go", "barrelBulletSpeed"));
            U[pa](M("[barrel] recoil", "number", function (a) {
              let b = parseFloat(a);
              if (b >= -1000 && b <= 1000) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ca.recoil;
            }, function (a) {
              ca.recoil = a;
            }, 0, "How recoil this barrel has when fired", "barrelRecoil"));
            U[pa](M("[barrel] max drones", "number", function (a) {
              let b = parseInt(a);
              if (b >= 0 && b <= 100) {
                if (!(ca.drones >= 0)) {
                  b = "";
                }
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              if ([0, 0, 1, 0, 1][ca.type]) {
                if (ca.drones >= 0) {
                  return ca.drones;
                } else {
                  return ca.drones = 3;
                }
              } else {
                return "";
              }
            }, function (a) {
              if ([0, 0, 1, 0, 1][ca.type]) {
                ca.drones = a;
              }
            }, "", "How many drones this barrel can make<br>Only accepts inputs for Drone Spawners and Minion Spawners", "barrelDroneLimit"));
            U[pa](M("[barrel] bullet weapon", "weapon code", function (a) {
              try {
                let b = JSON.parse(a);
                if (b.barrels) {
                  return {
                    ok: true,
                    value: JSON.stringify(b)
                  };
                }
              } catch (a) {}
            }, function () {
              if ([0, 0, 0, 1, 1, 1][ca.type]) {
                return JSON.stringify(ca.bulletWeapon) || JSON.stringify(S.weapons.factory.barrels[0].bulletWeapon);
              } else {
                return "";
              }
            }, function (a) {
              if ([0, 0, 0, 1, 1, 1][ca.type]) {
                ca.bulletWeapon = JSON.parse(a);
              }
            }, "", "Weapon code that bullets use<br>Only accepts inputs for Minion Spawners, Custom Trap Launchers, and Rocket Launchers", "barrelBulletWeapon"));
            U[pa](M("[barrel] bullet body", "body code", function (a) {
              try {
                let b = JSON.parse(a);
                if (b.bodyDamage >= 0 && (b.movementSpeed >= 0 || b.movementSpeed <= 0) && b.maxHealth >= 0) {
                  return {
                    ok: true,
                    value: JSON.stringify(b)
                  };
                }
              } catch (a) {}
            }, function () {
              if ([0, 0, 0, 1, 1, 1][ca.type]) {
                return JSON.stringify(ca.bulletBody) || JSON.stringify(S.weapons.factory.barrels[0].bulletBody);
              } else {
                return "";
              }
            }, function (a) {
              if ([0, 0, 0, 1, 1, 1][ca.type]) {
                ca.bulletBody = JSON.parse(a);
              }
            }, "", "Body code that bullets use<br>Only accepts inputs for Minion Spawners, Custom Trap Launchers, and Rocket Launchers", "barrelBulletBody"));
            U[pa](M("[barrel] polygon sides", "number", function (a) {
              let b = parseInt(a);
              if (b >= 3 && b <= 20 || b <= -1 && b >= -5) {
                if (ca.type !== 8) {
                  b = "";
                }
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              if (ca.type === 8) {
                if ("polygonSides" in ca) {
                  return ca.polygonSides;
                } else {
                  return 3;
                }
              } else {
                return "";
              }
            }, function (a) {
              if (ca.type === 8) {
                ca.polygonSides = a;
              }
            }, "", "What kind of polygon this barrel makes<br>Normal polygons: Triangle to Icosagon (3 to 20)<br>Polyhedra: Tetrahedron to Icosahedron (-1 to -5)<br>Only accepts inputs for Polygon Spawners", "barrelDrones"));
            U[pa](v("Delete barrel", "Deletes this barrel<br>This action can't be undone", function () {
              let a = ha.barrels.indexOf(ca);
              if (a >= 0) {
                ha.barrels.splice(a, 1);
                ca = false;
                U[c].visibility = "hidden";
                $();
              }
            }));
            U[pa](v("Duplicate barrel", "Duplicates this barrel", function () {
              let a = JSON.parse(JSON.stringify(ca));
              ha.barrels.push(a);
              X(a);
              $();
            }));
            V[pa](M("[turret] size", "number", function (a) {
              let b = parseFloat(a);
              if (b > 0 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return da.size;
            }, function (a) {
              da.size = a;
            }, 0, "Size of turret", "turretSize"));
            V[pa](M("[turret] offsetX", "number", function (a) {
              let b = parseFloat(a);
              if (b >= -100 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return -da.x;
            }, function (a) {
              da.x = -a;
            }, 0, "X offset of turret", "turretX"));
            V[pa](M("[turret] offsetY", "number", function (a) {
              let b = parseFloat(a);
              if (b >= -100 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return -da.y;
            }, function (a, b) {
              da.y = -a;
            }, 0, "Y offset of turret", "turretY"));
            V[pa](M("[turret] default angle", "number", function (a) {
              let b = parseFloat(a);
              if (a === "") {
                return {
                  ok: true,
                  value: ""
                };
              }
              if (b >= 0 || b <= 0) {
                b = b % 360;
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              if (da.angle >= 0 || da.angle <= 0) {
                return Math.round(da.angle * 1800 / Math.PI) / 10;
              } else {
                return "";
              }
            }, function (a) {
              if (a === "") {
                delete da.angle;
              } else {
                da.angle = Math.round(a * 10) * Math.PI / 1800;
              }
            }, 0, "direction turret points when it has no target<br>Leave blank to have it auro rotate", "turretDefaultAngle"));
            V[pa](M("[turret] barrel list", "barrel list", function (a) {
              try {
                let b = JSON.parse(a);
                if (b.barrels) {
                  return {
                    ok: true,
                    value: JSON.stringify(b.barrels)
                  };
                } else if (Array.isArray(b)) {
                  return {
                    ok: true,
                    value: JSON.stringify(b)
                  };
                }
              } catch (a) {}
            }, function () {
              return JSON.stringify(da.barrels);
            }, function (a) {
              da.barrels = JSON.parse(a);
            }, "", "List of barrels<br>Paste a weapon code and the barrels from that weapon will be used", "turretBarrels"));
            V[pa](v("Delete turret", "Deletes this turret<br>This action can't be undone", function () {
              let a = ha.weaponTurrets.indexOf(da);
              if (a >= 0) {
                ha.weaponTurrets.splice(a, 1);
                da = false;
                V[c].visibility = "hidden";
                _();
              } else {
                let a = ha.turrets.indexOf(da);
                if (a >= 0) {
                  ha.turrets.splice(a, 1);
                  da = false;
                  V[c].visibility = "hidden";
                  aa();
                }
              }
            }));
            V[pa](v("Duplicate turret", "Duplicates this turret", function () {
              let a = JSON.parse(JSON.stringify(da));
              let b = ha.weaponTurrets.indexOf(da) >= 0;
              if (b) {
                ha.weaponTurrets.push(a);
              } else {
                ha.turrets.push(a);
              }
              Y(a);
              if (b) {
                _();
              } else {
                aa();
              }
            }));
            W[pa](M("[aura] size", "number", function (a) {
              let b = parseFloat(a);
              if (b > 0 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ea.size;
            }, function (a) {
              ea.size = a;
            }, 0, "Size of aura base", "auraBaseSize"));
            W[pa](M("[aura] aura size", "number", function (a) {
              let b = parseFloat(a);
              if (b > 0 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ea.auraSize;
            }, function (a) {
              ea.auraSize = a;
            }, 0, "Size of aura", "auraSize"));
            W[pa](M("[aura] inner size", "number", function (a) {
              let b = parseFloat(a);
              if (b > 0 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ea.innerSize;
            }, function (a) {
              ea.innerSize = a;
            }, 0, "Size of aura indicator", "auraBaseSize"));
            W[pa](M("[aura] sides", "number", function (a) {
              let b = parseInt(a);
              if (b >= 0 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ea.innerSides;
            }, function (a) {
              ea.innerSides = a;
            }, 0, "Number of sides aura has", "auraSides"));
            W[pa](M("[aura] base sides", "number", function (a) {
              let b = parseInt(a);
              if (b >= 0 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ea.sides;
            }, function (a) {
              ea.sides = a;
            }, 0, "Number of sides aura base has", "auraBaseSides"));
            W[pa](M("[aura] alpha", "number", function (a) {
              let b = parseFloat(a);
              if (b >= 0 && b <= 1) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ea.alpha;
            }, function (a) {
              ea.alpha = a;
            }, 0, "Opacity of aura<br>1 = opaque<br>0 = transparent", "auraInnerSize"));
            W[pa](M("[aura] offsetX", "number", function (a) {
              let b = parseFloat(a);
              if (b >= -100 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return -ea.x;
            }, function (a) {
              ea.x = -a;
            }, 0, "X offset of aura", "auraX"));
            W[pa](M("[aura] offsetY", "number", function (a) {
              let b = parseFloat(a);
              if (b >= -100 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return -ea.y;
            }, function (a, b) {
              ea.y = -a;
            }, 0, "Y offset of aura", "auraY"));
            W[pa](M("[aura] angle", "number", function (a) {
              let b = parseFloat(a);
              if (b >= 0 || b <= 0) {
                b = b % 360;
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return Math.round(ea.d * 1800 / Math.PI) / 10 || 0;
            }, function (a) {
              ea.d = Math.round(a * 10) * Math.PI / 1800;
            }, 0, "Rotate aura", "auraD"));
            W[pa](M("[aura] rotation speed", "number", function (a) {
              let b = parseFloat(a);
              if (b >= -100 && b <= 100) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ea.rotationSpeed || 0;
            }, function (a) {
              ea.rotationSpeed = a;
            }, 0, "Make the aura spin", "auraRotationSpeed"));
            W[pa](M("[aura] type", "number", function (a) {
              let b = parseInt(a);
              if (b >= 0 && b <= 3) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              return ea.type;
            }, function (a, b) {
              ea.type = a;
              Z(ea);
              ba();
            }, 0, "Type of aura<br>0 = Damaging Aura<br>1 = Healing Aura<br>2 = Accelerating Aura<br>3 = Cosmetic Aura", "auraType"));
            const fa = function (a) {
              if (!a) {
                return;
              }
              if (a === "radiant" || a === "inherit" || a === "spike" || a === "barrel") {
                return a;
              }
              if (a.r >= 0 && a.g >= 0 && a.b >= 0) {
                return a;
              }
              let b = a.length;
              if (a.startsWith && a.startsWith("rgb(") && a[b - 1] === ")") {
                let c = a.slice(4, b - 1).split(",");
                let d = {
                  r: parseInt(c[0]),
                  g: parseInt(c[1]),
                  b: parseInt(c[2])
                };
                d.r = d.r > 255 ? 255 : d.r < 0 ? 0 : d.r;
                d.g = d.g > 255 ? 255 : d.g < 0 ? 0 : d.g;
                d.b = d.b > 255 ? 255 : d.b < 0 ? 0 : d.b;
                if (d.r >= 0 && d.g >= 0 && d.b >= 0) {
                  return d;
                }
              }
              if (a[0] === "#") {
                if (b === 4) {
                  let b = {
                    r: parseInt(a[1], 16) * 17 || 0,
                    g: parseInt(a[2], 16) * 17 || 0,
                    b: parseInt(a[3], 16) * 17 || 0
                  };
                  if (b.r >= 0 && b.g >= 0 && b.b >= 0) {
                    return b;
                  }
                } else if (b === 7) {
                  let b = {
                    r: parseInt(a[1] + a[2], 16) || 0,
                    g: parseInt(a[3] + a[4], 16) || 0,
                    b: parseInt(a[5] + a[6], 16) || 0
                  };
                  if (b.r >= 0 && b.g >= 0 && b.b >= 0) {
                    return b;
                  }
                }
              }
            };
            W[pa](M("[aura] color", "hover for formats", function (a) {
              let b = fa(a);
              if (b) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              let a = ea.color;
              if (a === "radiant" || a === "inherit" || a === "spike" || a === "barrel") {
                return a;
              } else {
                return Ua.rgb(a);
              }
            }, function (a) {
              ea.color = fa(a);
            }, 0, "What color the aura is<br>rgb(*, *, *)<br>#******<br>#***<br>inherit<br>barrel<br>spike<br>radiant", "auraColor"));
            W[pa](M("[aura] flash color", "see above", function (a) {
              if (a === "") {
                return {
                  ok: true,
                  value: [][0]
                };
              }
              let b = fa(a);
              if (b) {
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              let a = ea.flashColor;
              if (a === "radiant" || a === "inherit" || a === "spike" || a === "barrel") {
                return a;
              } else if (a) {
                return Ua.rgb(a);
              } else {
                return "";
              }
            }, function (a) {
              if (a) {
                ea.flashColor = fa(a);
              } else {
                delete ea.flashColor;
              }
            }, 0, "Enter a color to have it flash between the two specified colors", "auraFlashColor"));
            W[pa](M("[aura] color average", "number", function (a) {
              if (a === "") {
                return [][0];
              }
              let b = parseFloat(a);
              if (b >= 0) {
                if (b >= 1) {
                  b = [][0];
                }
                return {
                  ok: true,
                  value: b
                };
              } else if (b <= 0) {
                return {
                  ok: true,
                  value: 0
                };
              }
            }, function () {
              if (ea.colorAverage >= 0 && ea.colorAverage <= 1) {
                return ea.colorAverage;
              } else {
                return "";
              }
            }, function (a) {
              ea.colorAverage = a;
            }, 0, "Average the specified with the color of the tank<br>Leave blank for 1<br>0 = same color as tank<br>1 = specified color", "auraColorAverage"));
            W[pa](M("[aura] rotate", "true|false or 1|0", function (a) {
              if (a === "true" || a === "1") {
                return {
                  ok: true,
                  value: true
                };
              } else if (a === "false" || a === "0") {
                return {
                  ok: true,
                  value: false
                };
              }
            }, function () {
              if (ea.rotate) {
                return "true";
              } else {
                return "false";
              }
            }, function (a) {
              ea.rotate = a === true || a === "true" || a === "1" ? true : false;
            }, 0, "Whether the aura should rotate with the tank or point in one direction<br>Boolean input: true|false or 1|0", "auraRotateWithTank"));
            W[pa](M("[aura] hide base", "true|false or 1|0", function (a) {
              if (a === "true" || a === "1") {
                return {
                  ok: true,
                  value: true
                };
              } else if (a === "false" || a === "0") {
                return {
                  ok: true,
                  value: false
                };
              }
            }, function () {
              if (ea.hideBase) {
                return "true";
              } else {
                return "false";
              }
            }, function (a) {
              ea.hideBase = a === true || a === "true" || a === "1" ? true : false;
            }, 0, "Hide the base of the aura<br>Boolean input: true|false or 1|0", "auraRotate"));
            W[pa](v("Default Appearance", "Sets aura appearance to default values based on type", function () {
              ea.sides = 0;
              ea.innerSize = 0.5;
              if (ea.type === 0) {
                ea.color = {
                  r: 252,
                  g: 118,
                  b: 118
                };
                ea.innerSides = 0;
              } else if (ea.type === 1) {
                ea.color = {
                  r: 57,
                  g: 185,
                  b: 102
                };
                ea.innerSides = 8;
              } else if (ea.type === 2) {
                ea.color = {
                  r: 100,
                  g: 200,
                  b: 200
                };
                ea.innerSides = 12;
              }
              L.auraColor.get();
              L.auraSize.get();
              L.auraSides.get();
            }));
            W[pa](M("[aura] damage", "number", function (a) {
              let b = parseFloat(a);
              if (b >= 0 && b <= 10000) {
                if (ea.type !== 0) {
                  b = "";
                }
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              if (ea.type === 0) {
                return ea.auraDamage || 0;
              } else {
                return "";
              }
            }, function (a, b) {
              if (ea.type === 0) {
                ea.auraDamage = a;
              }
            }, 0, "Damage aura does<br>Only accepts values for Damaging Auras", "auraDamage"));
            W[pa](M("[aura] healing", "number", function (a) {
              let b = parseFloat(a);
              if (b >= 1 && b <= 10000) {
                if (ea.type !== 1) {
                  b = "";
                }
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              if (ea.type === 1) {
                return ea.healing || 1;
              } else {
                return "";
              }
            }, function (a, b) {
              if (ea.type === 1) {
                ea.healing = a;
              }
            }, 0, "How much healing the aura gives<br>Only accepts values for Healing Auras", "auraHealing"));
            W[pa](M("[aura] pull", "number", function (a) {
              let b = parseFloat(a);
              if (b >= -1000 && b <= 1000) {
                if (ea.type !== 2) {
                  b = "";
                }
                return {
                  ok: true,
                  value: b
                };
              }
            }, function () {
              if (ea.type === 2) {
                return ea.auraPull || 0;
              } else {
                return "";
              }
            }, function (a, b) {
              if (ea.type === 2) {
                ea.auraPull = a;
              }
            }, 0, "How much the aura pulls enemies toward it<br>Negative pull will push enemies away<br>Only accepts values for Accelerating Auras", "auraPull"));
            W[pa](v("Delete aura", "Deletes this aura<br>This action can't be undone", function () {
              let a = ha.auras.indexOf(ea);
              if (a >= 0) {
                ha.auras.splice(a, 1);
                ea = false;
                W[c].visibility = "hidden";
                ba();
              }
            }));
            W[pa](v("Duplicate aura", "Duplicates this aura", function () {
              let a = JSON.parse(JSON.stringify(ea));
              ha.auras.push(a);
              Z(a);
              ba();
            }));
            a[pa](g);
            a[pa](i);
            a[pa](k);
            a[pa](l);
            a[pa](n);
            a[pa](p);
            a[pa](q);
            a[pa](t);
            const ga = b.getContext("2d");
            const ha = {
              auras: [],
              barrels: [],
              body: "base",
              color: Ua.teamColors[0],
              team: 0,
              d: 0,
              fadeTime: 1,
              nx: 0,
              ny: 0,
              ox: 0,
              oy: 0,
              passive: false,
              passiveFade: 0,
              radiant: 0,
              sides: 0,
              size: 0,
              turretData: {},
              turrets: [],
              visualElements: [],
              weaponVisualElements: [],
              weapon: "node",
              weaponTurrets: [],
              x: 0,
              y: 0,
              _size: 0,
              level: 1,
              movementSpeed: 1,
              maxHealth: 1,
              bodyDamage: 1,
              weaponCameraSize: 1,
              cameraSize: 1
            };
            window.j = ha;
            let ia = 50;
            Ja.updateTank(ha);
            ha.size = 0;
            window.t = ha;
            $();
            _();
            aa();
            ba();
            window.ou = B;
            let ja = S.bodies[ha.body];
            if (ja) {
              ha.movementSpeed = ja.movementSpeed;
              ha.maxHealth = ja.maxHealth;
              ha.cameraSize = ja.cameraSizeMultiplier;
              ha.bodyDamage = ja.bodyDamage;
              ha.outerSize = ja.outerSize;
              ha.outerSides = ja.outerSides;
            }
            if (ha.outerSides >= 0 && ha.outerSize > 0) {
              B.set(ha.outerSides);
              C.set(ha.outerSize);
            } else {
              B.set(false, "");
              C.set(false, "");
            }
            D.set(ha.movementSpeed);
            z.set(ha.sides);
            G.set(ha.maxHealth);
            bodyCameraSize.set(ha.cameraSize);
            x.set(ha.weaponCameraSize);
            H.set(ha.bodyDamage);
            const ka = function () {
              ha._size = ia * (ha.bodySize ? ha.bodySize : 1);
              if (ha._size > 1000) {
                ha._size = 1000;
              }
              Za = ga;
              let a = -Ua.now + (Ua.now = performance.now());
              Ua.flash = Ua.now % 300 < 150;
              let b = Ua.now / 500 + 0.6;
              Ua.radiantColor.r = (1 + Math.sin(b)) * 127.5;
              Ua.radiantColor.g = (1 + Math.sin(b + Math.PI * 2 / 3)) * 127.5;
              Ua.radiantColor.b = (1 + Math.sin(b + Math.PI * 4 / 3)) * 127.5;
              if (d.active) {
                r -= (d.x - d.lx) * y;
                s -= (d.y - d.ly) * y;
                d.lx = d.x;
                d.ly = d.y;
              }
              A = 1;
              y = o.average(y, A * 1.25 * F, 5);
              Ua.updateTank(ha);
              Za.resetTransform();
              Za.scale(2, 2);
              Za.translate(250, 250);
              let c = 1 / y;
              Za.scale(c, c);
              Za.translate(-r, -s);
              let f = y * 250;
              let g = f * 2;
              Za.clearRect(r - f, s - f, g, g);
              if (m) {
                Za.fillStyle = Ua.rgb(Ua.grid.background);
                Za.fillRect(r - f, s - f, g, g);
                Za.fillStyle = Ua.grid.pattern;
                Za.fillRect(r - f, s - f, g, g);
              }
              Ua.drawRadiantAura(ha, true, true);
              Ua.drawTank(ha, ca, da, ea);
              Ua.drawAuras(ha);
              requestAnimationFrame(ka);
            };
            h();
            ka();
          } else if (C) {
            let a = document.createElement("textarea");
            a.className = "input";
            a[c].width = "calc(100% - 900px)";
            a[c].height = "calc(100% - 600px)";
            a[c].position = "absolute";
            a[c].top = "calc(50% - 200px)";
            a[c].left = "50%";
            a[c].transform = "translate(-50%, -50%)";
            a[c].fontFamily = "monospace";
            a[c].fontSize = "25px";
            a[c].background = "rgba(0, 0, 0, 0.9)";
            a[c].backdropFilter = "blur(10px)";
            a[c].resize = "none";
            a[c].fontWeight = "600";
            let b = document.createElement("button");
            b.textContent = "Start Server";
            b[c].width = "calc(100% - 878px)";
            b[c].height = "70px";
            b[c].position = "absolute";
            b[c].top = "calc(100% - 455px)";
            b[c].left = "50%";
            b[c].transform = "translate(-50%, -50%)";
            b[c].fontFamily = "monospace";
            b[c].fontSize = "25px";
            b[c].background = "rgba(0, 0, 0, 0.9)";
            b[c].backdropFilter = "blur(10px)";
            b[c].fontWeight = "600";
            b.className = "input";
            panel.appendChild(a);
            panel.appendChild(b);
            b.addEventListener("click", function () {
              let c = {
                parentPort: {
                  postMessage: function () {}
                },
                port: 3000,
                testing: 1,
                start: "",
                secret: {
                  p1: "a",
                  p2: "b"
                },
                standalone: 1
              };
              c.start = a.value;
              console.log(ab, c);
              if (ab) {
                c.start = a.value;
                a.remove();
                b.remove();
                try {
                  aa = ab.run(c);
                  window.data = aa;
                } catch (a) {
                  confirm(a);
                }
              }
            });
            a.value = "!function() {\n  const dim = dimension.create({\n    mapSize: 2000,\n    name: 'ffa',\n    type: 'ffa',\n    freeJoin: true,\n    allowScale: true,\n    displayName: 'Private Test',\n    displayColor: -5,\n    displayRadiant: 0,\n    walls: [],\n    gates: [],\n    background: {\n      r: 205,\n      g: 205,\n      b: 205\n    },\n    grid: {\n      r: 200,\n      g: 200,\n      b: 200\n    },\n    gridSize: 25,\n    maxPolygonSides: 13,\n    maxPolygonCount: 50,\n    spawnPlayer: function(team, tank) {\n      let s = dim.mapSize\n      if(tank.team > 4) { s -= 2000 }\n      return [(2 * Math.random() - 1) * s, (2 * Math.random() - 1) * s]\n    }\n  })\n}()";
            let d = S.weapons.node;
            let f = S.bodies.base;
            setInterval(W, 500);
            Ua.loop();
            const g = document.createElement("div");
            ca = function () {
              g.hidden = false;
              ba = true;
            };
            g.hidden = true;
            g[c].position = "absolute";
            g[c].width = g[c].height = "100%";
            const h = document.createElement("div");
            const i = document.createElement("div");
            h.className = "leftPanel";
            i.className = "rightPanel";
            i.right = true;
            overlay1.appendChild(g);
            g.appendChild(h);
            g.appendChild(i);
            const j = function (a) {
              if (!a || a.target === g) {
                v();
                da = ea = false;
                fa = ga = false;
                ha = ia = false;
                B();
                C();
                D();
              }
            };
            g.addEventListener("click", j);
            const k = function (a, b, d) {
              const f = document.createElement("div");
              f.textContent = d;
              f.classList = "bold text";
              f[c].fontSize = b.size;
              f[c].width = "100%";
              f[c].marginTop = "10px";
              if (b.marginTop) {
                f[c].marginTop = b.marginTop;
              }
              if (a.right) {
                f[c].textAlign = "right";
              }
              f[c].marginBottom = "10px";
              a.appendChild(f);
              return f;
            };
            const l = function () {
              if (aa.dimension && aa.generator) {
                let a = aa.dimension.dims.ffa.tanks[0];
                for (let a = la.tanks.length; a >= 0; a--) {
                  Ja.updateTank(la.tanks[a]);
                }
                aa.generator.setTankWeapon(a, a.weapon);
                aa.generator.setTankBody(a, a.body);
                aa.generator.updateTank(a);
                a.update();
              }
            };
            const m = function (a, b, d, f) {
              let g = document.createElement("button");
              g.className = "input";
              g.textContent = d;
              g[c].marginTop = "8px";
              g[c].width = "100%";
              g[c].fontWeight = "900";
              if (a.right) {
                g[c].float = "right";
              }
              g.addEventListener("click", f);
              a.appendChild(g);
              return g;
            };
            const n = function (a, b, d, f) {
              let g = document.createElement("div");
              g[c].height = "46.5px";
              g[c].marginTop = "1.5px";
              g[c].width = "100%";
              if (d.get) {
                f = d.get();
              }
              let h;
              if (b === "select") {
                h = document.createElement("select");
              } else if (b === "weapon" || b === "body" || b === "weapon-input" || b === "body-input" || b === "textarea") {
                h = document.createElement("textarea");
                h[c].resize = "none";
              } else {
                h = document.createElement("input");
                h.type = "text";
              }
              if (d.height) {
                h[c].height = d.height;
              }
              h.className = "input";
              g.f = h;
              if (d.width) {
                h[c].width = d.width;
              }
              if (d.readonly) {
                h.readonly = true;
              }
              h.placeholder = d.placeholder;
              h[c].marginTop = "6px";
              const i = document.createElement("span");
              i.textContent = d.label;
              i.classList = "light text";
              i[c].fontSize = "20px";
              i[c].marginLeft = i[c].marginRight = "15px";
              const j = document.createElement("br");
              if (a.right) {
                h[c].float = i[c].float = "right";
                i[c].transform = "translate(0, 14px)";
              }
              g.appendChild(h);
              g.appendChild(i);
              g.appendChild(j);
              a.appendChild(g);
              let k = d.min >= 0 || d.min <= 0 ? d.min : false;
              let l = d.max >= 0 || d.max <= 0 ? d.max : false;
              if (b === "color") {
                h.value = s(f);
                const a = function () {
                  let a = q(h.value);
                  if (a || a === "") {
                    f = s(a);
                    d.set(a);
                  }
                };
                h.addEventListener("input", function () {
                  a();
                });
                h.addEventListener("blur", function () {
                  a();
                  if (d.get) {
                    f = d.get();
                  }
                  h.value = s(f);
                });
              } else if (b === "angle") {
                h.value = o(f);
                const a = function () {
                  let a = parseFloat(h.value);
                  if (a >= 0 || a <= 0) {
                    if (k !== false && a < k) {
                      a = k;
                    } else if (l !== false && a > l) {
                      a = l;
                    }
                    f = p(a);
                    d.set(f);
                  }
                };
                h.addEventListener("input", function () {
                  a();
                });
                h.addEventListener("blur", function () {
                  a();
                  if (d.get) {
                    f = d.get();
                  }
                  h.value = o(f);
                });
              } else if (b === "float" || b === "int") {
                h.value = f;
                const a = b === "float" ? parseFloat : parseInt;
                const c = function () {
                  if (h.value === "" && d.allowEmpty) {
                    f = "";
                    d.set("");
                  }
                  let b = a(h.value);
                  if (b >= 0 || b <= 0) {
                    if (k !== false && b < k) {
                      b = k;
                    } else if (l !== false && b > l) {
                      b = l;
                    }
                    f = b;
                    d.set(f);
                  }
                };
                h.addEventListener("input", function () {
                  c();
                });
                h.addEventListener("blur", function () {
                  c();
                  if (d.get) {
                    f = d.get();
                  }
                  h.value = f;
                });
              } else if (b === "select") {
                for (let a in d.options) {
                  let b = document.createElement("option");
                  b.textContent = d.options[a];
                  b.setAttribute("value", a);
                  h.appendChild(b);
                }
                h.value = f;
                const a = function () {
                  let a = h.value;
                  f = a;
                  d.set(a);
                };
                h.addEventListener("input", function () {
                  a();
                });
                h.addEventListener("blur", function () {
                  a();
                  if (d.get) {
                    f = d.get();
                  }
                  h.value = f;
                });
              } else if (b === "weapon-input" || b === "body-input") {
                h.value = f ? JSON.stringify(f) : "";
                const a = function () {
                  let a = h.value;
                  if (a) {
                    f = JSON.parse(a);
                    d.set(f);
                  }
                };
                h.addEventListener("input", function () {
                  a();
                });
                h.addEventListener("blur", function () {
                  a();
                  if (d.get) {
                    f = d.get();
                  }
                  h.value = f ? JSON.stringify(f) : "";
                });
              }
              return g;
            };
            const o = function (a) {
              let b = a * 180 / Math.PI;
              return Math.round(b * 10) / 10;
            };
            const p = function (a) {
              return a * Math.PI / 180;
            };
            const q = function (a) {
              if (!a) {
                return "";
              }
              if (a.startsWith("rgb(")) {
                a = a.slice(4);
                let b = a.length;
                if (a[b - 1] === ")") {
                  a = a.slice(0, b - 1).split(",");
                  if (a.length === 3) {
                    let b = parseInt(a[0]);
                    let c = parseInt(a[1]);
                    let d = parseInt(a[2]);
                    if (b >= 0 && c >= 0 && d >= 0 && b <= 255 && c <= 255 && d <= 255) {
                      return {
                        r: b,
                        g: c,
                        b: d
                      };
                    } else {
                      return false;
                    }
                  } else {
                    return false;
                  }
                } else {
                  return false;
                }
              }
              return a;
            };
            const r = ["barrel", "spike", "radiant", "inherit"];
            const s = function (a) {
              if (!a) {
                return "";
              }
              if (a.r >= 0 && a.g >= 0 && a.b >= 0 && a.r <= 255 && a.g <= 255 && a.b <= 255) {
                return "rgb(" + a.r + ", " + a.g + ", " + a.b + ")";
              }
              if (typeof a === "string") {
                if (r.indexOf(a) >= 0) {
                  return a;
                } else {
                  return "";
                }
              }
              return "";
            };
            let t = "";
            let u = "";
            const v = function () {
              i.innerHTML = "";
              k(i, {
                size: "50px"
              }, "Import/Export");
              const a = m(i, {}, "Exit", function () {
                g.hidden = true;
                j();
                ba = false;
              });
              a[c].position = "absolute";
              a[c].width = "100px";
              a.classList = "input red";
              a[c].color = "rgb(255, 200, 200)";
              a[c].paddingTop = a[c].paddingBottom = "5px";
              a[c].paddingLeft = a[c].paddingRight = "10px";
              a[c].fontSize = "25px";
              a[c].top = "5px";
              a[c].left = "10px";
              let b = n(i, "weapon", {
                width: "350px",
                height: "250px",
                label: "Weapon",
                placeholder: "Weapon code",
                set: function (a) {
                  console.log(a);
                },
                get: function () {
                  return "";
                }
              });
              b.f.value = t;
              b.f.style.fontFamily = "monospace";
              b.f.addEventListener("input", function () {
                t = b.f.value;
              });
              let h = n(i, "body", {
                width: "350px",
                height: "250px",
                label: "Body",
                placeholder: "Body code",
                set: function (a) {
                  console.log(a);
                },
                get: function () {
                  return "";
                }
              });
              h.f.value = u;
              h.f.style.fontFamily = "monospace";
              h.f.addEventListener("input", function () {
                u = h.f.value;
              });
              m(i, {}, "Export Weapon & Body", function () {
                t = b.f.value = JSON.stringify(d);
                u = h.f.value = JSON.stringify(f);
              });
              m(i, {}, "Import Weapon", function () {
                try {
                  let a = JSON.parse(b.f.value);
                  for (let a in d) {
                    if (d.hasOwnProperty(a)) {
                      delete d[a];
                    }
                  }
                  for (let b in a) {
                    if (a.hasOwnProperty(b)) {
                      d[b] = a[b];
                    }
                  }
                  da = ea = false;
                  fa = ga = false;
                  ha = ia = false;
                  B();
                  C();
                  D();
                  l();
                } catch (a) {
                  console.warn(a);
                }
              });
              m(i, {}, "Import Body", function () {
                try {
                  let a = JSON.parse(h.f.value);
                  for (let a in f) {
                    if (f.hasOwnProperty(a)) {
                      delete f[a];
                    }
                  }
                  for (let b in a) {
                    if (a.hasOwnProperty(b)) {
                      f[b] = a[b];
                    }
                  }
                  da = ea = false;
                  fa = ga = false;
                  ha = ia = false;
                  B();
                  C();
                  D();
                  l();
                } catch (a) {
                  console.warn(a);
                }
              });
            };
            const w = function (a) {
              let b = function (a) {
                return a >= 0 || a <= 0;
              };
              if (a && b(a.x) && b(a.y)) {
                let c = {
                  x: a.x || 0,
                  y: a.y || 0,
                  d: (a.d || 0) % (Math.PI * 2),
                  width: a.width >= 0 ? a.width : 1,
                  height: a.height >= 0 ? a.height : 1,
                  type: a.type >= 0 ? a.type : 0,
                  time: a.time >= 0 ? a.time : 1,
                  recoil: b(a.recoil) ? a.recoil : 1,
                  penetration: a.penetration >= 0 ? a.penetration : 1,
                  reload: a.reload >= 0 ? a.reload : 1,
                  damage: a.damage >= 0 ? a.damage : 1,
                  delay: a.delay >= 0 ? a.delay : 0,
                  speed: a.speed || 0
                };
                if (a.visualType >= 0) {
                  c.visualType = a.visualType;
                }
                if (a.customBarrel) {
                  c.customBarrel = a.customBarrel;
                }
                if (a.flashColor) {
                  c.flashColor = a.flashColor;
                }
                if (a.colorAverage >= 0) {
                  c.colorAverage = a.colorAverage;
                }
                if (a.size >= 0) {
                  c.size = a.size;
                }
              }
            };
            const x = function (a) {
              if (a) {
                let b = {};
                if (a.barrels) {
                  let c = a.barrels;
                  let d = [];
                  for (let a = 0, b = c.length; a < b; a++) {
                    let b = w(c[a]);
                    if (b) {
                      d.push(b);
                    }
                  }
                  b.barrels = d;
                } else {
                  b.barrels = [];
                }
              }
            };
            const y = function (a, b) {
              j();
              if (!a || b) {
                if (!a) {
                  a = {
                    x: 0,
                    y: 0,
                    size: 0.8,
                    sectionWeapon: {
                      barrels: [{
                        damage: 1,
                        reload: 1,
                        delay: 0,
                        speed: 1,
                        width: 0.7,
                        height: 1.25,
                        d: 0,
                        x: 0,
                        y: 0,
                        penetration: 1,
                        type: 0,
                        recoil: 1,
                        time: 1
                      }],
                      weaponTurrets: []
                    },
                    sectionBody: {
                      turrets: [],
                      auras: []
                    }
                  };
                }
                f.turrets.splice(0, 0, a);
                l();
              }
              ha = a;
              D();
              const c = function () {
                if (aura.type === 0) {
                  damage.hidden = false;
                } else {
                  damage.hidden = true;
                }
                if (aura.type === 1) {
                  healing.hidden = false;
                } else {
                  healing.hidden = true;
                }
                if (aura.type === 2) {
                  pull.hidden = false;
                } else {
                  pull.hidden = true;
                }
              };
              i.innerHTML = "";
              k(i, {
                size: "50px"
              }, "Turret");
              k(i, {
                size: "30px",
                marginTop: "75px"
              }, "Size and Position");
              n(i, "float", {
                width: "100px",
                label: "Width",
                placeholder: "Number",
                min: 0,
                max: 100,
                set: function (b) {
                  a.size = b;
                  l();
                },
                get: function () {
                  return a.size;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Side Offset",
                placeholder: "Number",
                min: -100,
                max: 100,
                set: function (b) {
                  a.x = -b;
                  l();
                },
                get: function () {
                  return -a.x;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Forward Offset",
                placeholder: "Number",
                min: -100,
                max: 100,
                set: function (b) {
                  a.y = -b;
                  l();
                },
                get: function () {
                  return -a.y;
                }
              });
              k(i, {
                size: "30px",
                marginTop: "30px"
              }, "Attributes");
              let d = n(i, "weapon-input", {
                width: "350px",
                height: "250px",
                label: "Weapon",
                placeholder: "Weapon code",
                set: function (b) {
                  a.sectionWeapon = b;
                  l();
                },
                get: function () {
                  if (a.sectionWeapon) {
                    return a.sectionWeapon;
                  } else {
                    return {};
                  }
                }
              });
              d.f.style.fontFamily = "monospace";
              let g = n(i, "body-input", {
                width: "350px",
                height: "250px",
                label: "Body",
                placeholder: "Body code",
                set: function (b) {
                  a.sectionBody = b;
                  l();
                },
                get: function () {
                  if (a.sectionBody) {
                    return a.sectionBody;
                  } else {
                    return {};
                  }
                }
              });
              g.f.style.fontFamily = "monospace";
            };
            const z = function (a, b) {
              j();
              if (!a || b) {
                if (!a) {
                  a = {
                    x: 0,
                    y: 0,
                    type: 0,
                    size: 0.6,
                    sides: 0,
                    innerSides: 0,
                    innerSize: 0.5,
                    auraSize: 4,
                    auraDamage: 0.1,
                    alpha: 0.3,
                    color: {
                      r: 252,
                      g: 118,
                      b: 118
                    }
                  };
                }
                f.auras.splice(0, 0, a);
                l();
              }
              fa = a;
              C();
              const c = function () {
                if (a.type === 0) {
                  d.hidden = false;
                } else {
                  d.hidden = true;
                }
                if (a.type === 1) {
                  g.hidden = false;
                } else {
                  g.hidden = true;
                }
                if (a.type === 2) {
                  h.hidden = false;
                } else {
                  h.hidden = true;
                }
              };
              i.innerHTML = "";
              k(i, {
                size: "50px"
              }, "Aura");
              n(i, "select", {
                width: "300px",
                label: "Aura Type",
                options: {
                  0: "Damaging Aura",
                  1: "Healing Aura",
                  2: "Accelerating Aura",
                  3: "Cosmetic Aura"
                },
                set: function (b) {
                  a.type = parseInt(b);
                  c();
                  l();
                  C();
                },
                get: function () {
                  return a.type;
                }
              }, a.type);
              m(i, {}, "Default Appearance", function () {
                a.sides = 0;
                a.innerSize = 0.5;
                if (fa.type === 0) {
                  fa.color = {
                    r: 252,
                    g: 118,
                    b: 118
                  };
                  fa.innerSides = 0;
                } else if (fa.type === 1) {
                  fa.color = {
                    r: 57,
                    g: 185,
                    b: 102
                  };
                  fa.innerSides = 8;
                } else if (fa.type === 2) {
                  fa.color = {
                    r: 100,
                    g: 200,
                    b: 200
                  };
                  fa.innerSides = 12;
                }
                l();
                C();
                z(a);
              });
              k(i, {
                size: "30px",
                marginTop: "75px"
              }, "Size and Position");
              n(i, "float", {
                width: "100px",
                label: "Aura Radius",
                placeholder: "Number",
                min: 0,
                max: 100,
                set: function (b) {
                  a.auraSize = b;
                  l();
                },
                get: function () {
                  return a.auraSize;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Width",
                placeholder: "Number",
                min: 0,
                max: 100,
                set: function (b) {
                  a.size = b;
                  l();
                },
                get: function () {
                  return a.size;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Side Offset",
                placeholder: "Number",
                min: -100,
                max: 100,
                set: function (b) {
                  a.x = -b;
                  l();
                },
                get: function () {
                  return -a.x;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Forward Offset",
                placeholder: "Number",
                min: -100,
                max: 100,
                set: function (b) {
                  a.y = -b;
                  l();
                },
                get: function () {
                  return -a.y;
                }
              });
              k(i, {
                size: "30px",
                marginTop: "30px"
              }, "Attributes");
              let d = n(i, "float", {
                width: "100px",
                label: "Damage",
                placeholder: "Number",
                min: 0,
                max: 1e+24,
                set: function (b) {
                  a.auraDamage = b;
                  l();
                },
                get: function () {
                  if (a.auraDamage >= 0) {
                    return a.auraDamage;
                  } else {
                    return 1;
                  }
                }
              });
              let g = n(i, "float", {
                width: "100px",
                label: "Healing",
                placeholder: "Number",
                min: 0,
                max: 1e+24,
                set: function (b) {
                  a.healing = b;
                  l();
                },
                get: function () {
                  if (a.healing >= 1) {
                    return a.healing;
                  } else {
                    return 1;
                  }
                }
              });
              let h = n(i, "float", {
                width: "100px",
                label: "Pull",
                placeholder: "Number",
                min: -1e+24,
                max: 1e+24,
                set: function (b) {
                  a.auraPull = b;
                  l();
                },
                get: function () {
                  return a.auraPull || 0;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Sides",
                placeholder: "Number",
                min: 0,
                max: 50,
                set: function (b) {
                  a.innerSides = b;
                  l();
                },
                get: function () {
                  return a.innerSides || 0;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Base Sides",
                placeholder: "Number",
                min: 0,
                max: 50,
                set: function (b) {
                  a.sides = b;
                  l();
                },
                get: function () {
                  return a.sides || 0;
                }
              });
              n(i, "select", {
                width: "300px",
                label: "Rotation",
                options: {
                  0: "Absolute",
                  1: "Relative"
                },
                set: function (b) {
                  a.rotate = parseInt(b) ? 1 : 0;
                  c();
                  l();
                  C();
                },
                get: function () {
                  if (a.rotate) {
                    return 1;
                  } else {
                    return 0;
                  }
                }
              }, a.rotate ? 1 : 0);
              n(i, "angle", {
                width: "100px",
                label: "Rotation Offset",
                placeholder: "Number",
                min: -1e+24,
                max: 1e+24,
                set: function (b) {
                  a.d = b % (Math.PI * 2);
                  l();
                },
                get: function () {
                  return a.d || 0;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Rotation Speed",
                placeholder: "Number",
                min: -1e+24,
                max: 1e+24,
                set: function (b) {
                  a.rotationSpeed = b;
                  l();
                },
                get: function () {
                  return a.rotationSpeed || 0;
                }
              });
              n(i, "color", {
                width: "300px",
                label: "Aura Color",
                placeholder: "Color",
                set: function (b) {
                  if (b) {
                    a.color = b;
                  } else {
                    delete a.color;
                  }
                  l();
                },
                get: function () {
                  if (a.color) {
                    return a.color;
                  } else {
                    return "";
                  }
                }
              });
              n(i, "color", {
                width: "300px",
                label: "Flash Color",
                placeholder: "Color",
                set: function (b) {
                  if (b) {
                    a.flashColor = b;
                  } else {
                    delete a.flashColor;
                  }
                  l();
                },
                get: function () {
                  if (a.flashColor) {
                    return a.flashColor;
                  } else {
                    return "";
                  }
                }
              });
              n(i, "float", {
                width: "100px",
                min: 0,
                max: 1,
                allowEmpty: true,
                label: "Color Average",
                placeholder: "Number",
                set: function (b) {
                  if (b) {
                    a.colorAverage = b;
                  } else {
                    delete a.colorAverage;
                  }
                  l();
                },
                get: function () {
                  if (a.colorAverage) {
                    return a.colorAverage;
                  } else {
                    return "";
                  }
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Particles",
                placeholder: "Number",
                min: 0,
                max: 10,
                set: function (b) {
                  a.particles = b;
                  l();
                },
                get: function () {
                  if (a.particles >= 0) {
                    return a.particles;
                  } else {
                    return 1;
                  }
                }
              });
              n(i, "float", {
                width: "100px",
                min: 0,
                max: 1,
                allowEmpty: true,
                label: "Aura Opacity",
                placeholder: "Number",
                set: function (b) {
                  if (b) {
                    a.alpha = b;
                  } else {
                    delete a.alpha;
                  }
                  l();
                },
                get: function () {
                  if (a.alpha) {
                    return a.alpha;
                  } else {
                    return "";
                  }
                }
              });
              n(i, "select", {
                width: "300px",
                label: "Hide Aura Base",
                options: {
                  0: "No",
                  1: "Yes"
                },
                set: function (b) {
                  a.hideBase = parseInt(b) ? 1 : 0;
                  c();
                  l();
                  C();
                },
                get: function () {
                  if (a.hideBase) {
                    return 1;
                  } else {
                    return 0;
                  }
                }
              }, a.hideBase ? 1 : 0);
              m(i, {}, "Delete Aura", function () {
                let b = f.auras.indexOf(a);
                if (b >= 0) {
                  f.auras.splice(b, 1);
                  j();
                  l();
                  C();
                }
              });
              m(i, {}, "Duplicate Aura", function () {
                let b = JSON.parse(JSON.stringify(a));
                z(b, true);
              });
              c();
            };
            const A = function (a, b) {
              j();
              if (!a || b) {
                if (!a) {
                  a = {
                    damage: 1,
                    reload: 1,
                    delay: 0,
                    speed: 1,
                    width: 0.5,
                    height: 1,
                    d: 0,
                    x: 0,
                    y: 0,
                    penetration: 1,
                    type: 0,
                    recoil: 1,
                    time: 1
                  };
                }
                d.barrels.splice(0, 0, a);
                l();
              }
              da = a;
              B();
              const c = function () {
                if (a.type === 2 || a.type === 4) {
                  if (!(a.drones >= 0)) {
                    a.drones = 3;
                  }
                  f.hidden = false;
                } else {
                  delete a.drones;
                  f.hidden = true;
                }
                if (a.type === 8) {
                  if (!(a.polygonSides >= 0) && !(a.polygonSides <= 0)) {
                    a.polygonSides = 3;
                  }
                  g.hidden = false;
                } else {
                  g.hidden = true;
                }
                if (a.type === 3 || a.type === 4) {
                  if (!a.bulletWeapon) {
                    if (a.type === 3) {
                      a.bulletWeapon = {
                        barrels: [],
                        weaponTurrets: []
                      };
                    } else if (a.type === 4) {
                      a.bulletWeapon = {
                        barrels: [{
                          damage: 0.5,
                          reload: 1,
                          delay: 0,
                          speed: 1,
                          width: 0.5,
                          height: 1,
                          d: 0,
                          x: 0,
                          y: 0,
                          penetration: 1,
                          type: 0,
                          recoil: 1,
                          time: 1
                        }],
                        weaponTurrets: []
                      };
                    }
                  }
                  if (!a.bulletBody) {
                    if (a.type === 3) {
                      a.bulletBody = {
                        movementSpeed: 1,
                        maxHealth: 1,
                        bodyDamage: 1,
                        sides: 4,
                        turrets: [{
                          x: 0,
                          y: 0,
                          size: 0.8,
                          barrels: [{
                            damage: 1.2,
                            reload: 2.5,
                            delay: 0,
                            speed: 1,
                            width: 0.7,
                            height: 1.3,
                            d: 0,
                            x: 0,
                            y: 0,
                            penetration: 1,
                            type: 0,
                            recoil: 1,
                            time: 1
                          }]
                        }],
                        auras: []
                      };
                    } else if (a.type === 4) {
                      a.bulletBody = {
                        movementSpeed: 1,
                        maxHealth: 1,
                        bodyDamage: 1,
                        sides: 0,
                        turrets: [],
                        auras: []
                      };
                    }
                  }
                } else {
                  delete a.bulletWeapon;
                  delete a.bulletBody;
                }
              };
              i.innerHTML = "";
              k(i, {
                size: "50px"
              }, "Barrel");
              n(i, "select", {
                width: "300px",
                label: "Barrel Type",
                options: {
                  0: "Cannon",
                  1: "Trap Launcher",
                  2: "Drone Spawner",
                  3: "Custom Trap Launcher",
                  4: "Minion Spawner",
                  5: "Rocker Launcher",
                  6: "Player Spawner",
                  7: "Polyp Spawner",
                  8: "Polygon Spawner",
                  9: "Nothing Barrel"
                },
                set: function (b) {
                  a.type = parseInt(b);
                  c();
                  l();
                  B();
                },
                get: function () {
                  return a.type;
                }
              }, a.type);
              n(i, "select", {
                width: "300px",
                label: "Visual Type",
                options: {
                  "-1": "Unset",
                  0: "Cannon",
                  1: "Trap Launcher",
                  2: "Drone Spawner",
                  3: "Custom Trap Launcher",
                  4: "Minion Spawner",
                  5: "Rocker Launcher",
                  6: "Player Spawner",
                  7: "Polyp Spawner",
                  8: "Polygon Spawner",
                  9: "Nothing Barrel"
                },
                set: function (b) {
                  b = parseInt(b);
                  if (b >= 0) {
                    a.visualType = b;
                  } else {
                    delete a.visualType;
                  }
                  l();
                },
                get: function () {
                  if (a.visualType >= 0) {
                    return a.visualType;
                  } else {
                    return -1;
                  }
                }
              });
              k(i, {
                size: "30px",
                marginTop: "30px"
              }, "Size and Position");
              n(i, "angle", {
                width: "100px",
                label: "Rotation",
                placeholder: "Number",
                min: -1e+24,
                max: 1e+24,
                set: function (b) {
                  a.d = b % (Math.PI * 2);
                  l();
                },
                get: function () {
                  return a.d;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Length",
                placeholder: "Number",
                min: 0,
                max: 100,
                set: function (b) {
                  a.height = b;
                  l();
                },
                get: function () {
                  return a.height;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Width",
                placeholder: "Number",
                min: 0,
                max: 100,
                set: function (b) {
                  a.width = b;
                  l();
                },
                get: function () {
                  return a.width;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Side Offset",
                placeholder: "Number",
                min: -100,
                max: 100,
                set: function (b) {
                  a.x = b;
                  l();
                },
                get: function () {
                  return a.x;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Forward Offset",
                placeholder: "Number",
                min: -100,
                max: 100,
                set: function (b) {
                  a.y = -b;
                  l();
                },
                get: function () {
                  return -a.y;
                }
              });
              k(i, {
                size: "30px",
                marginTop: "30px"
              }, "Attributes");
              n(i, "color", {
                width: "300px",
                label: "Barrel Color",
                placeholder: "Color",
                set: function (b) {
                  if (b) {
                    a.color = b;
                  } else {
                    delete a.color;
                  }
                  l();
                },
                get: function () {
                  if (a.color) {
                    return a.color;
                  } else {
                    return "";
                  }
                }
              });
              n(i, "color", {
                width: "300px",
                label: "Flash Color",
                placeholder: "Color",
                set: function (b) {
                  if (b) {
                    a.flashColor = b;
                  } else {
                    delete a.flashColor;
                  }
                  l();
                },
                get: function () {
                  if (a.flashColor) {
                    return a.flashColor;
                  } else {
                    return "";
                  }
                }
              });
              n(i, "float", {
                width: "100px",
                min: 0,
                max: 1,
                allowEmpty: true,
                label: "Color Average",
                placeholder: "Color",
                set: function (b) {
                  if (b) {
                    a.colorAverage = b;
                  } else {
                    delete a.colorAverage;
                  }
                  l();
                },
                get: function () {
                  if (a.colorAverage) {
                    return a.colorAverage;
                  } else {
                    return "";
                  }
                }
              });
              n(i, "color", {
                width: "300px",
                label: "Bullet Color",
                placeholder: "Color",
                set: function (b) {
                  if (b) {
                    a.bulletColor = b;
                  } else {
                    delete a.bulletColor;
                  }
                  l();
                },
                get: function () {
                  if (a.bulletColor) {
                    return a.bulletColor;
                  } else {
                    return "";
                  }
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Reload",
                placeholder: "Number",
                min: 0,
                max: 1e+24,
                set: function (b) {
                  a.reload = b;
                  l();
                },
                get: function () {
                  return a.reload;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Recoil",
                placeholder: "Number",
                min: -1e+24,
                max: 1e+24,
                set: function (b) {
                  a.recoil = b;
                  l();
                },
                get: function () {
                  return a.recoil || 0;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Spread",
                placeholder: "Number",
                min: -1e+24,
                max: 1e+24,
                set: function (b) {
                  a.spread = b;
                  l();
                },
                get: function () {
                  return a.spread || 0;
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Bullet Size",
                placeholder: "Number",
                min: 0,
                max: 1e+24,
                set: function (b) {
                  a.size = b;
                  l();
                },
                get: function () {
                  if (a.size >= 0) {
                    return a.size;
                  } else {
                    return 1;
                  }
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Bullet Damage",
                placeholder: "Number",
                min: 0,
                max: 1e+24,
                set: function (b) {
                  a.damage = b;
                  l();
                },
                get: function () {
                  if (a.damage >= 0) {
                    return a.damage;
                  } else {
                    return 1;
                  }
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Bullet Speed",
                placeholder: "Number",
                min: -1e+24,
                max: 1e+24,
                set: function (b) {
                  a.speed = b;
                  l();
                },
                get: function () {
                  if (a.speed >= 0) {
                    return a.speed;
                  } else {
                    return 1;
                  }
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Bullet Penetration",
                placeholder: "Number",
                min: 0,
                max: 1e+24,
                set: function (b) {
                  a.penetration = b;
                  l();
                },
                get: function () {
                  if (a.penetration >= 0) {
                    return a.penetration;
                  } else {
                    return 1;
                  }
                }
              });
              n(i, "float", {
                width: "100px",
                label: "Barrel Delay",
                placeholder: "Number",
                min: 0,
                max: 1e+24,
                set: function (b) {
                  a.delay = b;
                  l();
                },
                get: function () {
                  if (a.delay >= 0) {
                    return a.delay;
                  } else {
                    return 1;
                  }
                }
              });
              const f = n(i, "float", {
                width: "100px",
                label: "Maximum Drones",
                placeholder: "Number",
                min: 0,
                max: 1e+24,
                set: function (b) {
                  a.drones = b;
                  l();
                },
                get: function () {
                  if (a.drones >= 0) {
                    return a.drones;
                  } else {
                    return 3;
                  }
                }
              });
              const g = n(i, "float", {
                width: "100px",
                label: "Polygon Sides",
                placeholder: "Number",
                min: 3,
                max: 12,
                set: function (b) {
                  a.polygonSides = b;
                  l();
                },
                get: function () {
                  if (a.polygonSides >= 0 || a.polygonSides <= 0) {
                    return a.polygonSides;
                  } else {
                    return 3;
                  }
                }
              });
              m(i, {}, "Delete Barrel", function () {
                let b = d.barrels.indexOf(a);
                if (b >= 0) {
                  d.barrels.splice(b, 1);
                  j();
                  l();
                  B();
                }
              });
              m(i, {}, "Duplicate Barrel", function () {
                let b = JSON.parse(JSON.stringify(a));
                A(b, true);
              });
              c();
            };
            k(h, {
              size: "50px"
            }, "Weapon");
            n(h, "float", {
              width: "100px",
              label: "Weapon Camera Size Multiplier",
              placeholder: "Number",
              min: 0,
              max: 100,
              set: function (a) {
                d.cameraSizeMultiplier = a;
                l();
              },
              get: function () {
                if (d.cameraSizeMultiplier >= 0) {
                  return d.cameraSizeMultiplier;
                } else {
                  return 1;
                }
              }
            }, 1);
            let B = function () {
              let a = k(h, {
                size: "30px",
                marginTop: "30px"
              }, "Barrels (0)");
              let b = document.createElement("button");
              b.className = "input";
              b.textContent = "+";
              b.addEventListener("click", function () {
                A();
              });
              b[c].width = b[c].height = "35px";
              b[c].padding = "0px";
              b[c].fontWeight = "900";
              b[c].marginLeft = b[c].marginRight = "8px";
              a.appendChild(b);
              let f = document.createElement("div");
              f.className = "barrelListInner";
              a.appendChild(f);
              let g = ["Cannon", "Trap Launcher", "Drone Spawner", "Custom Trap Launcher", "Minion Spawner", "Rocket Launcher", "Player Spawner", "Polyp Spawner", "Polygon Spawner", "Nothing Barrel"];
              let i = function () {
                f.innerHTML = "";
                let a = d.barrels;
                let b = a.length;
                console.log(da);
                for (let d = 0; d < b; d++) {
                  let b = a[d];
                  let h = document.createElement("button");
                  h.className = "input";
                  h[c].width = "100%";
                  h[c].textAlign = "left";
                  h[c].marginBottom = "8px";
                  h.textContent = "" + g[b.type];
                  h[c].fontWeight = "900";
                  if (b === da) {
                    h[c].background = "rgba(255, 255, 0, 0.2)";
                  }
                  h.addEventListener("mouseover", function () {
                    ea = b;
                  });
                  h.addEventListener("mouseout", function () {
                    if (ea === b) {
                      ea = false;
                    }
                  });
                  let j = d;
                  h.addEventListener("click", function () {
                    if (b !== da) {
                      A(b);
                      i();
                    }
                  });
                  f.appendChild(h);
                }
              };
              i();
              return i;
            }();
            k(h, {
              size: "50px",
              marginTop: "30px"
            }, "Body");
            n(h, "float", {
              width: "100px",
              label: "Body Camera Size Multiplier",
              placeholder: "Number",
              min: 0,
              max: 100,
              set: function (a) {
                f.cameraSizeMultiplier = a;
                l();
              },
              get: function () {
                if (f.cameraSizeMultiplier >= 0) {
                  return f.cameraSizeMultiplier;
                } else {
                  return 1;
                }
              }
            }, 1);
            n(h, "int", {
              width: "100px",
              label: "Sides",
              placeholder: "Number",
              min: 0,
              max: 50,
              set: function (a) {
                f.sides = a;
                l();
              },
              get: function () {
                return f.sides || 0;
              }
            }, 0);
            n(h, "int", {
              width: "100px",
              label: "Outer Sides",
              placeholder: "Number",
              min: 0,
              max: 50,
              set: function (a) {
                f.outerSides = a;
                l();
              },
              get: function () {
                return f.outerSides || 0;
              }
            }, 0);
            n(h, "int", {
              width: "100px",
              label: "Outer Size",
              placeholder: "Number",
              min: 0,
              max: 50,
              set: function (a) {
                f.outerSize = a;
                l();
              },
              get: function () {
                return f.outerSize || 0;
              }
            }, 0);
            n(h, "float", {
              width: "100px",
              label: "Body Damage",
              placeholder: "Number",
              min: 0,
              max: 1e+24,
              set: function (a) {
                f.bodyDamage = a;
                l();
              },
              get: function () {
                if (f.bodyDamage >= 0) {
                  return f.bodyDamage;
                } else {
                  return 0;
                }
              }
            }, 1);
            n(h, "float", {
              width: "100px",
              label: "Max Health",
              placeholder: "Number",
              min: 0,
              max: 1e+24,
              set: function (a) {
                f.maxHealth = a;
                l();
              },
              get: function () {
                if (f.maxHealth >= 0) {
                  return f.maxHealth;
                } else {
                  return 1;
                }
              }
            }, 1);
            n(h, "float", {
              width: "100px",
              label: "Movement Speed",
              placeholder: "Number",
              min: 0,
              max: 1000000000,
              set: function (a) {
                f.movementSpeed = a;
                l();
              },
              get: function () {
                if (f.movementSpeed >= 0 || f.movementSpeed <= 0) {
                  return f.movementSpeed;
                } else {
                  return 1;
                }
              }
            }, 1);
            n(h, "float", {
              width: "100px",
              label: "Size Multiplier",
              placeholder: "Number",
              min: 0,
              max: 1000,
              set: function (a) {
                f.size = a;
                l();
              },
              get: function () {
                if (f.size >= 0) {
                  return f.size;
                } else {
                  return 1;
                }
              }
            }, 1);
            let C = function () {
              let a = k(h, {
                size: "30px",
                marginTop: "30px"
              }, "Auras (0)");
              let b = document.createElement("button");
              b.className = "input";
              b.textContent = "+";
              b.addEventListener("click", function () {
                z();
              });
              b[c].width = b[c].height = "35px";
              b[c].padding = "0px";
              b[c].fontWeight = "900";
              b[c].marginLeft = b[c].marginRight = "8px";
              a.appendChild(b);
              let d = document.createElement("div");
              d.className = "barrelListInner";
              a.appendChild(d);
              let g = ["Damaging Aura", "Healing Aura", "Accelerating Aura", "Cosmetic Aura"];
              let i = function () {
                d.innerHTML = "";
                let a = f.auras;
                let b = a.length;
                for (let f = 0; f < b; f++) {
                  let b = a[f];
                  let h = document.createElement("button");
                  h.className = "input";
                  h[c].width = "100%";
                  h[c].textAlign = "left";
                  h[c].marginBottom = "8px";
                  h.textContent = "" + g[b.type];
                  h[c].fontWeight = "900";
                  if (b === fa) {
                    h[c].background = "rgba(255, 255, 0, 0.2)";
                  }
                  h.addEventListener("mouseover", function () {
                    ga = b;
                  });
                  h.addEventListener("mouseout", function () {
                    if (ga === b) {
                      ga = false;
                    }
                  });
                  let j = f;
                  h.addEventListener("click", function () {
                    if (b !== fa) {
                      fa = b;
                      z(b);
                      i();
                    }
                  });
                  d.appendChild(h);
                }
              };
              i();
              return i;
            }();
            let D = function () {
              let a = k(h, {
                size: "30px",
                marginTop: "30px"
              }, "Turrets (0)");
              let b = document.createElement("button");
              b.className = "input";
              b.textContent = "+";
              b.addEventListener("click", function () {
                y();
              });
              b[c].width = b[c].height = "35px";
              b[c].padding = "0px";
              b[c].fontWeight = "900";
              b[c].marginLeft = b[c].marginRight = "8px";
              a.appendChild(b);
              let d = document.createElement("div");
              d.className = "barrelListInner";
              a.appendChild(d);
              let g = [];
              let i = function () {
                d.innerHTML = "";
                let a = f.turrets;
                let b = a.length;
                for (let f = 0; f < b; f++) {
                  let b = a[f];
                  let g = document.createElement("button");
                  g.className = "input";
                  g[c].width = "100%";
                  g[c].textAlign = "left";
                  g[c].marginBottom = "8px";
                  g.textContent = "Turret";
                  g[c].fontWeight = "900";
                  if (b === ha) {
                    g[c].background = "rgba(255, 255, 0, 0.2)";
                  }
                  g.addEventListener("mouseover", function () {
                    ia = b;
                  });
                  g.addEventListener("mouseout", function () {
                    if (ia === b) {
                      ia = false;
                    }
                  });
                  let h = f;
                  g.addEventListener("click", function () {
                    if (b !== ha) {
                      ha = b;
                      y(b);
                      i();
                    }
                  });
                  d.appendChild(g);
                }
              };
              i();
              return i;
            }();
            v();
          } else {
            if (localStorage.token) {
              Ja.captchaResponse = localStorage.token;
              window.onloadCallback = function () {
                grecaptcha.render(document.getElementsByClassName("g-recaptcha").item(0));
                Ha();
              };
            } else {
              Ja.captchaResponse = localStorage.token = "scenexe2-nocaptcha";
              window.onloadCallback = function () {
                grecaptcha.render(document.getElementsByClassName("g-recaptcha").item(0));
                Ha();
              };
            }
            setInterval(W, 500);
            Ua.loop();
          }
          function bb() {
            tankEditor.innerHTML = "";
            const a = function (a, b, d, f) {
              let g = {
                x: 0,
                y: 0,
                sides: a,
                color: Ua.getPolygonColor(a),
                size: b,
                d: Math.PI / 4,
                fadeTime: 1,
                radiant: d || 0
              };
              let h = f;
              let i = document.createElement("canvas");
              i[c].border = "1px solid rgb(200, 200, 200)";
              i[c].margin = "5px";
              i.width = i.height = 64;
              let j = i.getContext("2d");
              let k = Za;
              Za = j;
              Za.translate(32, 32);
              Za.scale(h, h);
              g.size /= h;
              Ua.drawRadiantAura(g);
              Ua.drawPolygon(g);
              window.ctx = k;
              tankEditor[pa](i);
            };
            const b = function (a, b, d, f, g, h) {
              h = h || 0;
              let i = {
                x: 0,
                y: 0,
                color: Ua.getTankColor(d, b),
                size: f,
                d: 0,
                fadeTime: 1,
                passiveFade: 0,
                ...S.weapons[a],
                ...S.bodies[b]
              };
              let j = g;
              let k = document.createElement("canvas");
              k[c].border = "1px solid rgb(200, 200, 200)";
              k[c].margin = "5px";
              k.width = k.height = 64;
              let l = k.getContext("2d");
              let m = Za;
              Za = l;
              Za.translate(32 + h, 32 - h);
              Za.scale(j, j);
              Za.rotate(Math.PI * -3 / 4);
              i.size /= j;
              Ua.drawTank(i);
              window.ctx = m;
              tankEditor[pa](k);
            };
            for (let b = 3; b < 15; b++) {
              a(b, 20, 0, 1.2 - (b - 3) * 0.07);
            }
            a(150, 20, 0, 0.2);
            for (let b = 1; b < 6; b++) {
              a(-b, 20, 0, 0.9 - (b - 1) * 0.1);
            }
            for (let b = 3; b < 8; b++) {
              a(b, 10, 5, 0.55 - (b - 3) * 0.02);
            }
            for (let b = 1; b < 6; b++) {
              a(-b, 15, 3, 0.5 - (b - 1) * 0.05);
            }
            b("abyssling", "abyssling", 8, 18, 0.4);
            b("abyssguardian", "abyssguardian", 8, 18, 0.3);
            b("booster", "base", 3, 18, 0.5);
            b("undercovercop", "base", 4, 18, 0.5);
            b("ganymede", "andromeda", 6, 25, 0.3);
            b("wave", "fountain", 8, 15, 0.5);
            b("wave", "foundry", 8, 15, 0.5);
            b("wave", "battalion", 8, 15, 0.5);
            b("wave", "saw", 8, 15, 0.5);
            b("conglomerate", "fabricator", 8, 15, 0.5);
            b("test", "test", 4, 10, 0.3);
            b("wrench", "base", 4, 7, 0.3, -12);
            b("nova", "celestial", 6, 22, 0.5);
            b("quasar", "meteor", 6, 22, 0.5);
            b("charon", "comet", 6, 22, 0.5);
            b("synope", "hyperion", 6, 22, 0.5);
            b("blazar", "void", 6, 22, 0.5);
            b("moon", "galaxy", 6, 22, 0.5);
            b("asteroid", "corvus", 6, 22, 0.5);
            b("amalgam", "inferno", 6, 13, 0.5);
            b("riot", "inferno", 2, 13, 0.5, -5);
            b("alpha", "saw", 2, 13, 0.5, -5);
            b("penta", "battalion", 2, 13, 0.5, -3);
            b("arsenal", "battalion", 2, 13, 0.5, -3);
            b("marksman", "saw", 2, 13, 0.5, -3);
            b("defender", "defender", 2, 20, 0.3);
            b("engineer", "battalion", 7, 17, 0.5, -3);
            b("hatcher", "sentry", 0, 17, 0.5, 1);
            b("factory", "sentry", 0, 17, 0.5, -5);
            b("mono", "base", 3, 13, 0.5, -3);
          }
          const cb = {
            leftId: false,
            leftPos: [0, 0],
            leftDelta: [0, 0],
            rightId: false,
            rightPos: [0, 0],
            rightDelta: [0, 0],
            start: function (a) {
              if (a.clientX < window.innerWidth * 0.5) {
                if (cb.leftId === false) {
                  cb.leftId = a.identifier;
                  cb.leftPos = [Ua.scale * a.clientX, Ua.scale * a.clientY];
                  joystickLeft[c].left = cb.leftPos[0] + "px";
                  joystickLeft[c].top = cb.leftPos[1] + "px";
                  joystickLeftInner[c].transform = "translate(10px, 10px)";
                  joystickLeft[c].visibility = "visible";
                }
              } else if (cb.rightId === false) {
                o.mouse.down = true;
                cb.rightId = a.identifier;
                cb.rightPos = [Ua.scale * a.clientX, Ua.scale * a.clientY];
                joystickRight[c].left = cb.rightPos[0] + "px";
                joystickRight[c].top = cb.rightPos[1] + "px";
                joystickRightInner[c].transform = "translate(10px, 10px)";
                joystickRight[c].visibility = "visible";
              }
            },
            move: function (a) {
              if (a.identifier === cb.leftId) {
                let b = Ua.scale * a.clientX;
                let d = Ua.scale * a.clientY;
                cb.leftDelta = [b - cb.leftPos[0], d - cb.leftPos[1]];
                let f = [cb.leftDelta[0], cb.leftDelta[1]];
                let g = Math.sqrt(cb.leftDelta[0] * cb.leftDelta[0] + cb.leftDelta[1] * cb.leftDelta[1]);
                if (g > 80) {
                  let a = 80 / g;
                  f[0] *= a;
                  f[1] *= a;
                }
                joystickLeftInner[c].transform = "translate(" + (f[0] + 10) + "px, " + (f[1] + 10) + "px)";
                ma(w[G], ["direction", (Math.round(Math.atan2(f[1] - 10, f[0] - 10) * 100 / Math.PI) % 200 + 200) % 200]);
              } else if (a.identifier === cb.rightId) {
                let b = Ua.scale * a.clientX;
                let d = Ua.scale * a.clientY;
                cb.rightDelta = [b - cb.rightPos[0], d - cb.rightPos[1]];
                let f = [cb.rightDelta[0], cb.rightDelta[1]];
                let g = Math.sqrt(cb.rightDelta[0] * cb.rightDelta[0] + cb.rightDelta[1] * cb.rightDelta[1]);
                if (g > 50) {
                  let a = 50 / g;
                  f[0] *= a;
                  f[1] *= a;
                }
                n.o = true;
                n.x = f[0] * 0.02;
                n.y = f[1] * 0.02;
                joystickRightInner[c].transform = "translate(" + (f[0] + 10) + "px, " + (f[1] + 10) + "px)";
                o.mouse.d = Math.atan2(10 - f[0], f[1] - 10);
              }
            },
            end: function (a) {
              if (a.identifier === cb.leftId) {
                cb.leftId = false;
                joystickLeft[c].visibility = "hidden";
                ma(w[G], ["direction", false]);
              } else if (a.identifier === cb.rightId) {
                o.mouse.down = false;
                cb.rightId = false;
                joystickRight[c].visibility = "hidden";
              }
            }
          };
          document[oa]("touchstart", function (a) {
            for (let b = a.changedTouches.length - 1; b >= 0; b--) {
              cb.start(a.changedTouches[b]);
            }
          });
          document[oa]("touchmove", function (a) {
            for (let b = a.changedTouches.length - 1; b >= 0; b--) {
              cb.move(a.changedTouches[b]);
            }
            a.preventDefault();
          }, {
            passive: false
          });
          document[oa]("touchend", function (a) {
            for (let b = a.changedTouches.length - 1; b >= 0; b--) {
              cb.end(a.changedTouches[b]);
            }
          });
          function db() {
            let a = window.tankData2;
            let b = "let weaponUpgradeMap = {\n";
            let c = Object.keys(a.weaponUpgradeMap).sort();
            for (let d in c) {
              let f = c[d];
              b += "  '" + f + "': " + JSON.stringify({
                level: a.weaponUpgradeMap[f].level,
                upgrades: a.weaponUpgradeMap[f].upgrades.sort()
              }) + ",\n";
            }
            b += "}\nlet bodyUpgradeMap = {\n";
            let d = Object.keys(a.bodyUpgradeMap).sort();
            for (let c in d) {
              let f = d[c];
              b += "  '" + f + "': " + JSON.stringify({
                level: a.bodyUpgradeMap[f].level,
                upgrades: a.bodyUpgradeMap[f].upgrades.sort()
              }) + ",\n";
            }
            b += "}\nlet weapons = {\n";
            let f = function (a) {
              if (a && a.length > 0) {
                for (let b = 0, c = a.length; b < c; b++) {
                  let c = a[b];
                  if (c.barrels) {
                    c.sectionWeapon = {
                      barrels: c.barrels,
                      weaponTurrets: []
                    };
                    delete c.barrels;
                  }
                }
              }
            };
            let g = Object.keys(a.weapons).sort();
            for (let c in g) {
              let d = g[c];
              let h = JSON.parse(JSON.stringify(a.weapons[d]));
              if (h.weaponTurrets) {
                f(h.weaponTurrets);
              }
              for (let a = h.barrels.length - 1; a >= 0; a--) {
                let b = h.barrels[a];
                if (b.bulletWeapon) {
                  f(b.bulletWeapon.weaponTurrets);
                }
                if (b.bulletBody) {
                  f(b.bulletBody.turrets);
                }
              }
              b += "  '" + d + "': " + JSON.stringify(h) + ",\n";
            }
            b += "}\nlet bodies = {\n";
            let h = Object.keys(a.bodies).sort();
            for (let c in h) {
              let d = h[c];
              let g = JSON.parse(JSON.stringify(a.bodies[d]));
              if (g.turrets) {
                f(g.turrets);
              }
              b += "  '" + d + "': " + JSON.stringify(g) + ",\n";
            }
            b += "}\nwindow.tankData = { weapons, bodies, weaponUpgradeMap, bodyUpgradeMap }";
            console.log(b);
          }
          window.pretty = db;
          window.disc = function () {
            w[G].close();
          };
          (function (a) {
            let b = "";
            for (let c = 0; c < 20; c++) {
              b += String.fromCharCode(Math.floor(Math.random() * 65536));
            }
            let c = true;
            a += "ript";
            window[b] = function () {
              c = false;
            };
            document.write("<" + a + ">window[" + JSON.stringify(b) + "]();document.currentScript.remove()</" + a + ">");
            delete window[b];
            if (c) {
              va.recieve = {};
              va.send = {};
            }
          })("sc");
          (function () {
            const a = function (a, b) {
              let c = function (a) {};
              let d = function (a) {};
              _ = function () {
                return {
                  readyState: 1,
                  send: function (a) {
                    d(a);
                  },
                  addEventListener: function (a, b) {
                    if (a === "open") {
                      b();
                    } else if (a === "message") {
                      c = function (a) {
                        b({
                          data: a
                        });
                      };
                    }
                  }
                };
              };
              Ha();
              a({
                on: function (a, b) {
                  if (a === "message") {
                    d = function (a) {
                      b(a);
                    };
                  }
                },
                send: function (a) {
                  c(a);
                }
              });
            };
            let b = false;
            Object.defineProperty(window, "tankData", {
              get: function () {
                if (b) {
                  b = false;
                  return S;
                }
              }
            });
            window.require = function (c) {
              if (c === "msgpackr") {
                return {
                  pack: function () {
                    return msgpack.encode(...arguments);
                  },
                  unpack: function () {
                    return msgpack.decode(...arguments);
                  }
                };
              } else if (c === "ws") {
                return {
                  WebSocketServer: function (b) {
                    return {
                      on: function (b, c) {
                        if (b === "connection") {
                          setTimeout(function () {
                            a(c);
                          }, 1000);
                        }
                      }
                    };
                  }
                };
              } else if (c === "perf_hooks") {
                return {
                  performance: performance
                };
              } else if (c === "fs") {
                return {
                  readFileSync: function (a) {
                    if (a === "./server/tankData.js") {
                      b = true;
                      return "window.tankData=tankData";
                    }
                  }
                };
              } else if (c === "https" || c === "http") {
                return {
                  createServer: function (a) {
                    return {
                      on: function (a, b) {},
                      listen: function (a) {}
                    };
                  }
                };
              }
            };
            let c = {};
            window.__dirname = "";
            window.module = c;
            Object.defineProperty(c, "exports", {
              get: function () {
                return {};
              },
              set: function (a) {
                if (C) {
                  ab = a;
                }
              }
            });
            window.process = {
              on: function () {},
              exit: function () {}
            };
          })();
          (function () {
            const a = new RegExp(na("Lyg/OlthLXowLTkhIyQlJicqKy89P15fYHt8fX4tXSsoPzpcLlthLXowLTkhIyQlJicqKy89P15fYHt8fX4tXSspKnwiKD86W1x4MDEtXHgwOFx4MGJceDBjXHgwZS1ceDFmXHgyMVx4MjMtXHg1Ylx4NWQtXHg3Zl18XFxbXHgwMS1ceDA5XHgwYlx4MGNceDBlLVx4N2ZdKSoiKUAoPzooPzpbYS16MC05XSg/OlthLXowLTktXSpbYS16MC05XSk/XC4pK1thLXowLTldKD86W2EtejAtOS1dKlthLXowLTldKT98XFsoPzooPzooMig1WzAtNV18WzAtNF1bMC05XSl8MVswLTldWzAtOV18WzEtOV0/WzAtOV0pKVwuKXszfSg/OigyKDVbMC01XXxbMC00XVswLTldKXwxWzAtOV1bMC05XXxbMS05XT9bMC05XSl8W2EtejAtOS1dKlthLXowLTldOig/OltceDAxLVx4MDhceDBiXHgwY1x4MGUtXHgxZlx4MjEtXHg1YVx4NTMtXHg3Zl18XFxbXHgwMS1ceDA5XHgwYlx4MGNceDBlLVx4N2ZdKSspXF0pLw=="));
            const b = function () {
              let b = prompt("Enter email address:");
              if (!a.test(b)) {
                return alert("Email invalid");
              }
              let c = b.indexOf("@");
              if (c < 0) {
                return alert("Email invalid");
              }
              let d = b.slice(0, c);
              let f = b.slice(c + 1);
              let g = ["gmail.com", "outlook.com", "hotmail.com", "msn.com"];
              if (d.length >= 256) {
                return alert("Email too long");
              }
              if (g.indexOf(f) < 0) {
                return alert("Email domain invalid. Please use one of: " + g.join(", "));
              }
              ma(w[G], ["createAccount", [d, f]]);
            };
            const d = function (a) {
              let b = function () {};
              let d = document.createElement("div");
              d.style = "position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(127, 127, 127, 0.6)";
              document.body.appendChild(d);
              let f = document.createElement("input");
              f.className = "input";
              f.style = "position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);";
              f.placeholder = a;
              f[c].background = "rgba(0, 0, 0, 0.8)";
              f[c].width = "500px";
              d.appendChild(f);
              f.focus();
              let g = document.createElement("button");
              g.className = "input";
              g.style = "position:absolute;top:50%;left:50%;transform:translate(20px, 40px);width:200px;";
              g.textContent = "submit";
              d.appendChild(g);
              const h = function () {
                d.remove();
                b(f.value);
              };
              g.onclick = h;
              f.onkeydown = function (a) {
                if (a.key === "Enter") {
                  h();
                }
              };
              let i = document.createElement("button");
              i.className = "input";
              i.style = "position:absolute;top:50%;right:50%;transform:translate(-20px, 40px);width:200px;";
              i.textContent = "cancel";
              i.onclick = function () {
                d.remove();
              };
              d.appendChild(i);
              return {
                then: function (a) {
                  b = a;
                }
              };
            };
            const f = function () {
              d("Enter username:").then(function (a) {
                if (!a || a.length <= 0 || a.length > 30 || a === "null") {
                  return alert("Invalid username");
                }
                for (let b = a.length - 1; b >= 0; b--) {
                  if ("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-=_+[]{}\\|;':\",./<>?`~".indexOf(a[b]) < 0) {
                    return alert("Invalid username");
                  }
                }
                d("Password: [passwords are stored as SHA256 hashes]").then(function (b) {
                  if (!b || b.length <= 0 || b === "null" || b.length > 30) {
                    return alert("Invalid password");
                  }
                  ma(w[G], ["createAccount", [a, b]]);
                  Ja.login = [a, b];
                  sessionStorage.login = btoa(JSON.stringify(Ja.login)).replaceAll("=", "_");
                });
              });
            };
            const g = function (a) {
              d("Enter username:").then(function (b) {
                b = b.toLowerCase();
                if (!b || b.length <= 0 || b.length > 30) {
                  return alert("Invalid username");
                }
                for (let a = b.length - 1; a >= 0; a--) {
                  if ("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-=_+[]{}\\|;':\",./<>?`~".indexOf(b[a]) < 0) {
                    return alert("Invalid username");
                  }
                }
                d("Enter password:").then(function (d) {
                  if (!d || d.length <= 0 || d === "null") {
                    return alert("Invalid password");
                  }
                  Ja.login = [b, d];
                  sessionStorage.login = btoa(JSON.stringify(Ja.login)).replaceAll("=", "_");
                  w.ws.forceClose = true;
                  Ha();
                  Ua.serverSelectSlide.data = false;
                  serverSelectLowerText.textContent = "???";
                  Ua.slideSelect("Connecting...", Ua.teamColors[7], 0, 1);
                  respawnText.textContent = "";
                  Ua.reset();
                  Ya.setPlayButton(false);
                  Ya.setOverlay(0);
                  if (respawnPanel[c].top === "-100%") {
                    panel[c].opacity = 1;
                  }
                  window.clicked2 = false;
                  window.clicked = false;
                  a.target[c].filter = "grayscale(100%)";
                  document.getElementById("b1")[c].filter = "grayscale(100%)";
                });
              });
            };
            window.clicked = function (a) {
              f(a);
            };
            window.clicked2 = function (a) {
              g(a);
            };
            window.clicked3 = function () {
              return;
              setTimeout(function () {
                let a = confirm("Would you like to set your account description? Press cancel to skip");
                if (a) {
                  let a = prompt("Enter description here:");
                  if (a && a.length > 0) {}
                }
              }, 100);
            };
          })();
          window.connectTo = Ja.connectTo;
          window.loaded = function () {
            (function () {
              let a = window.screenshots;
              let b = a.length;
              const c = function () {
                let a = [];
                for (let c = 0; c < b; c++) {
                  a.splice(Math.floor(Math.random() * (c + 1)), 0, c);
                }
                return a;
              };
              let d = 0;
              let f = c();
              setTimeout(function () {
                const a = function (a) {
                  try {
                    if (d >= b && !(a >= 0)) {
                      d = 0;
                      f = c();
                    }
                    let g = window.screenshots[a >= 0 ? a : f[d]];
                    if (!g.decoded) {
                      let b = pako.ungzip(atob(g).split("").map(a => a.charCodeAt(0)), {
                        to: "string"
                      });
                      b = window.msgpack.decode(Ja.base64.decode(b));
                      g = window.screenshots[a >= 0 ? a : f[d]] = b;
                      g.decoded = true;
                    }
                    Ja.splash.next(g);
                    if (!(a >= 0)) {
                      d++;
                    }
                  } catch (a) {
                    console.warn(a);
                  }
                };
                a();
                window.__k = a;
              });
            })();
          };
        })();
      })();
    })();
  })();
})(6);