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
