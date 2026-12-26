const portfolioProjects = [];

// Each guide is a plan. Results are intentionally left for the lab owner to record.
const sampleLabs = [
  {
    category:'IT Support', tools:'Windows 11 · DNS · Help desk',
    en:['Help Desk | The missing intranet',
      'A user can reach an internal site by IP but not by name. Work through a sample ticket from first reply to closure.',
      'In a test network, set up a local site at help.test. Save a successful lookup and page load as your baseline.',
      'Point one test workstation at a lab resolver without the record. Compare its DNS settings and lookup results with a working workstation.',
      'Restore the intended resolver. Confirm that the user can open help.test by name after reconnecting.',
      'Publish a redacted ticket with the symptom, root cause, before and after lookup results, and a plain-language reply to the user.'],
    so:['Taageerada IT-ga | Cilad DNS',
      'Bog gudaha ah ayaa ku furmaya cinwaanka IP-ga balse magaciisa kuma furmayo. Xalliso codsigan laga bilaabo jawaabta koowaad ilaa xiritaanka.',
      'Shabakad tijaabo ah ku samee bogga help.test. Kaydi natiijada DNS iyo sawirka bogga marka uu shaqaynayo.',
      'Hal kombiyuutar u dooro DNS tijaabo ah oo aan diiwaankaas hayn. Isbarbar dhig dejintiisa iyo natiijada kombiyuutar shaqaynaya.',
      'Ku celi DNS-kii saxda ahaa. Hubi in help.test uu magaciisa ku furmayo marka dib loo xirmo.',
      'Soo bandhig codsiga, sababta ciladda, natiijooyinka ka hor iyo ka dib iyo jawaabta isticmaalaha. Ka saar xogta gaarka ah.']
  },
  {
    category:'System Administration',tools:'Windows Server · Active Directory · NTFS',
    en:['New employee onboarding',
      'Give a new Finance employee access to the right shared folder and verify what happens when they move to another team.',
      'Create Finance and Support groups, two test accounts and a shared folder in an isolated Windows domain.',
      'Assign modify rights through the Finance group. Test reading and editing a sample file with each account.',
      'Move the Finance user to Support, sign out and back in, then verify the old access is gone.',
      'Show the group diagram and a table of expected and observed read and write permissions before and after the transfer.'],
    so:['Shaqaale cusub iyo rukhsadaha faylasha',
      'Shaqaale maaliyadeed u oggolow galka uu u baahan yahay. Tijaabi waxa isbeddelaya marka uu waax kale u wareego.',
      'Domain Windows ah oo gooni u ah tijaabada ka samee laba kooxood, Finance iyo Support, laba akoon iyo gal wadaag ah.',
      'Kooxda Finance sii rukhsadda wax ka beddelka. Labada akoon ku tijaabi akhrinta iyo beddelka fayl tusaale ah.',
      'Shaqaalaha u wareeji Support. Ka bax oo dib u gal, kadib hubi in rukhsaddii hore meesha ka baxday.',
      'Soo bandhig jaantuska kooxaha iyo jadwal muujinaya rukhsadaha la filayey iyo natiijada ka hor iyo ka dib wareejinta.']
  },
  {
    category:'Linux Administration',tools:'Ubuntu · Nginx · systemd · rsync',
    en:['Restore a Linux web service',
      'Recover a test site from a backup and measure how long it takes to bring the correct version back online.',
      'Serve a sample page on an Ubuntu VM. Record its version, file permissions and HTTP response.',
      'Schedule a backup to a second test volume. Confirm it ran, then change the sample page and restore the saved copy to a staging folder.',
      'Compare the restored content and permissions to the original. Redeploy it, reboot the VM and verify the page and service status.',
      'Share the recovery checklist, timer log, measured restore time and evidence that the original page returned.'],
    so:['Soo celinta adeeg web oo Linux ah',
      'Bog tijaabo ah ka soo celi nuqul kayd ah. Cabbir waqtiga ay qaadato in boggii saxda ahaa dib u shaqeeyo.',
      'Ubuntu VM ku martigeli bog tijaabo ah. Qor noociisa, rukhsadaha faylka iyo jawaabta HTTP.',
      'Jadwal u samee kayd ku dhacaya disk labaad. Hubi inuu shaqeeyey, beddel bogga tijaabada kadibna nuqulkii hore ku soo celi gal gooni ah.',
      'Isbarbar dhig faylasha iyo rukhsadaha. Dib u geli bogga, dib u shid VM-ka oo hubi adeegga iyo bogga.',
      'Soo bandhig tallaabooyinka soo celinta, diiwaanka jadwalka, waqtiga aad cabbirtay iyo caddaynta bogga soo noqday.']
  },
  {
    category:'Cybersecurity',tools:'Wazuh · CSV · Authentication logs',
    en:['Investigate a sign-in alert',
      'Use synthetic sign-in records to decide whether an alert needs further review or reflects a simple typo.',
      'Prepare sample events with timestamps, fictional users and outcomes. Include one typo followed by a successful login and one cluster of failures.',
      'Group events by account and five-minute window. Flag three or more failures as a lab rule and compare the two cases.',
      'Add a normal sign-in and a case just below the threshold. Record whether the rule behaves as expected and where it might mislead an analyst.',
      'Publish the synthetic CSV, a timeline, the alert logic and a short incident note explaining what you can and cannot conclude.'],
    so:['Baarista digniinta gelitaanka',
      'Adeegso diiwaanno macmal ah si aad u kala saarto qalad qoraal iyo digniin u baahan baaritaan.',
      'Samee xog tijaabo ah oo leh waqtiyo, magacyo mala-awaal ah iyo natiijooyin. Ku dar hal qalad oo uu guul raacdo iyo dhowr gelitaan oo fashilma.',
      'U kala saar akoon iyo muddo shan daqiiqo ah. Digniin u samee saddex fashil ama ka badan oo isbarbar dhig labada xaaladood.',
      'Ku dar gelitaan caadi ah iyo laba fashil. Qor haddii xeerku u shaqeeyey sidii la filayey iyo meelaha uu khalad keeni karo.',
      'Soo bandhig CSV-ga macmalka ah, dhacdooyinka siday u kala horreeyeen, xeerka iyo warbixin koobaysa waxa xogtu caddeynayso iyo waxa aan laga ogaan karin.']
  }
];
