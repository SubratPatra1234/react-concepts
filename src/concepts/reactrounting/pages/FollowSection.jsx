import React from "react";

const FollowSection = () => {
  const data = [
    {
      image:
        "https://media.istockphoto.com/id/1562983249/photo/portrait-of-happy-and-successful-businessman-indian-man-smiling-and-looking-at-camera.jpg?s=2048x2048&w=is&k=20&c=6Vjbpv_7a1et5e_7OYsXoBOUyK1RaolsbwxBchSQdB0=",
      name: "Satya",
      action: "follow",
      notify: "followed by rajesh swain",
      idname: "satyabrata_mallick",
    },
    {
      image:
        "https://media.istockphoto.com/id/1830126474/photo/portrait-of-a-business-man-sitting-in-an-office.jpg?s=2048x2048&w=is&k=20&c=BaPWYz0zmylY0wlSCThsbOYfry_SM-NP37JD4kKQwDI=",
      name: "Priyabrata Behera",
      notify: "Suggested for you",
      action: "follow",
      idname: "priya_brata_456",
    },
    {
      image:
        "https://media.istockphoto.com/id/2073254261/photo/an-adult-man-is-using-his-smartphone.jpg?s=2048x2048&w=is&k=20&c=aQ5Lje-XdmgRhZ_2UC-8WirHq44lB0WOLfQ90fbYUZI=",
      name: "Dibyax Ranjan Mohanty",
      notify: "Suggested for you",
      action: "follow",
      idname: "dibya_123",
    },
    {
      image:
        "https://media.istockphoto.com/id/1587315781/photo/happy-laughing-guy-posing-with-arms-folded.jpg?s=2048x2048&w=is&k=20&c=RYZxoo-Wysu-I0fiCp5vu5XuwgZJ-Znq7T6MbOUGItY=",
      name: "Jagan Parida",
      notify: "Suggested for you",
      action: "follow",
      idname: "jagana_parida562",
    },
    {
      image:
        "https://media.istockphoto.com/id/1388648617/photo/confident-caucasian-young-man-in-casual-denim-clothes-with-arms-crossed-looking-at-camera.jpg?s=2048x2048&w=is&k=20&c=flnvtu_GJu1JoAR5VstHfMjQhuUR7Sv4L62hwm7NWwQ=",
      name: "Rocky Mishra",
      notify: "Suggested for you",
      action: "follow",
      follow: "leela_mallick",
      idname: "rocky_mishra789",
    },
  ];
  return (
    <div className="w-[35%] h-full  flex justify-center p-6 ">
      <div className="w-[380px] h-full  flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <img
              src="https://media.istockphoto.com/id/1369199360/photo/portrait-of-a-handsome-young-businessman-working-in-office.jpg?s=2048x2048&w=is&k=20&c=R_Neuu8r9szb2yH56Ck9q9Tfd3kLFWClJGp_riHSKEE="
              alt=""
              className="w-[50px] h-[50px] rounded-full"
            />
            <div className="flex flex-col">
              <h2 className="font-bold gap-0">subratpatra943</h2>
              <h2>Subrat Patra</h2>
            </div>
          </div>
          <p className="text-blue-400">Switch</p>
        </div>
        <div className="flex items-center justify-between">
          <p>Suggested for you</p>
          <p>See All</p>
        </div>

        <ul className="space-y-3">
          {data.map((ele) => {
            return (
              <li>
                <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <img
                    src={ele.image}
                    alt=""
                    className="w-[50px] h-[50px] rounded-full"
                  />
                  <div className="flex flex-col">
                    <h2 className="font-bold gap-0">{ele.name}</h2>
                    <h2>{ele.notify}</h2>
                  </div>
                </div>
                <p className="text-blue-400">{ele.action}</p>
              </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-9">About . Help . Press . API . Jobs . Privacy . Terms . Locations .Language . Meta Verified</p>
      </div>
    </div>
  );
};

export default FollowSection;
