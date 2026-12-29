# 3D reconstruction

The exceptional result is a character that remains attractive and expressive after the material, hair, camera, and pose change. Design the workflow around that test.

Begin with the strongest evidence. Extract settled reference frames from the actual footage. Separate what is seen in a portrait crop from what is seen in a full-height body shot. Calibrate the camera and use a held-out angle before deciding that a sculpt is a match.

Create a neutral grey clay study with detachable layers. The clay is a measuring instrument, so it must not carry makeup, hair shadows, costume straps, or a baked emotion. The head, eyes, brows, lashes, hair, beard, mouth parts, and clothing stay editable and rigged to the existing skeleton.

Let the picture remain the source. Feed the model's own neutral material and the relevant construction views into the reconstruction path, then compare the resulting Blender mesh and native engine render. Image models can propose a form and Tripo can fill geometry, but neither establishes unseen depth. Blender cleanup and the existing rig settle that question.

Use OpenCV to compare the source and render at the same camera and at held-out views. Measure landmarks, silhouette, pose, eye contact, layer clearance, hairline contact, neck joins, and material neutrality. Treat a critic's visual judgement as a separate signal from a metric. When they disagree, make the disagreement visible and test the assumption that produced it.

Keep the first complete slice worth keeping. A single approved head with separate hair and a working expression range is more useful than a large unverified library. Carry the same checks to every preset and record whether a body proportion is observed in the video or is an original Zendo choice.

## Evidence from a native clay pass

The first believable picture is not the first believable asset. In a Tripo-to-Blender-to-native chain, the raw bald Tripo surface can retain the source's facial planes while retopology, eyelids, brows, materials and camera fitting erase them. Line up all stages with the same camera and toggle one layer at a time before deciding to regenerate the head.

Lighting deserves the same discipline as geometry. A candidate that lowers static error can still be wrong when it adds false neck or shoulder relief, splits a pupil reflection, or switches hair rim and fill on one side of a light sweep. Hold the body, pose, camera and exposure fixed, compare the whole silhouette, and keep rejected shader candidates as evidence instead of folding them into the production default.

When an eye refit makes the mouth look lower, test the hypothesis on byte-identical images. Four changed eye corners produced a 4.89% eye-spacing lip shift in one native comparison, while the lower face was unchanged. The attractive solution is often a better camera and a clearer measurement contract, not a new sculpt.

## Find where the character changed

Line up the submitted guide, unmodified reconstruction, cleaned mesh, live rig and native frame. Use the same scale, light direction, camera and gaze. Toggle brows, lashes, eyes, hair and clothing one at a time. If the original surface still has the right planes, retain it and fix the first stage that loses them.

For a removable haircut, start with one hollow piece. Check the opening, roots, profile, underside, temple and nape. A single front input can invent a smooth cap or a tied knot behind convincing curls. Keep that control and try separate, coherent turns with an identical front input. Fit the interior to the cranium, preserve the air in the outer locks, and taper the nape around the neck. Check it with and without the ears showing. Correct the large forms before adding fine strands.

For mobile eyes, keep separate controls for the aperture, depth around the socket, globe pivot, gaze, iris contrast and lid shadow. Compare the exposed lid and the fold against the original geometry. Render through closure and unilateral winks from both sides. Test partial closure and extreme gaze before accepting a convincing still.

Inspect the neck seam in a cross-section and under grazing light. A continuous surface may still have separate shading normals. Check the actual weld positions and skinning before moving the anatomy. Verify that the final saved scene contains the same material and layer settings as the render used to approve it.

Save to a fresh version and reopen with scripts disabled. Prove a no-edit round trip, then move a small patch and verify which packed rows changed. Preserve the previous file, generation receipts and configuration so an improvement can be compared or reversed.

## Challenge the finished character

Set the artist’s original clay beside the actual uploaded image, raw GLB, reopened sculpt and live portrait. Compare the same expression with hair on, hair alone and every accessory off. Let the viewer tell a study from an editable character at a glance. A convincing four-view hair model can still lose the lock in front of an eye or end in a shelf at the nape when fitted.

When several faces drift the same way, first question the comparison. Eye corners chosen by a detector can move when lashes darken. Check the lip groove directly, inspect the camera and measure the posed surface before editing the whole set. Keep visibility exclusions with each result.

Test light against the whole silhouette. In one clay study, softening a cheek shadow created false ridges down the neck and across a shoulder. Retain the old version, hold the body and camera fixed, and isolate shadow, diffuse shape and reflection. Look for a horizontal split across the pupil at portrait size, then turn the light and watch the hair shadow move across the chest. Keep a rendering change private until the rest of the character survives it.

## Design for the view the person is choosing

Look at a face the size of its picker tile, then at its real editing scale. A frame that clears an entire spinning bun and beard can make the eyes unreadable. Hold eye height and crown clearance in the portrait. Show the complete ends when the person is choosing a hairstyle, beard or garment. Keep the locked camera for the actual comparison and judge the relaxed figure in clothing.

If a brow looks painted on, preserve its expressive arc as a hidden guide. Root tapered groups in triangles on the moving face. Carry the same interpolation weights through a frown, raised brow, wink, blink, speech and neutral recovery. Reopen the scene before testing. Change the brow alone under matched light. A prettier result after changing both the shoulders and the key light cannot establish what the brow contributed.

Check the whole shape before committing to another generation. A dark inner eye corner may be occluded lid tissue, a floating lock may still be connected and a line across the neck can be a jump in normals. Compare isolated parts, depth, normals and a reversed light. Keep the smallest change that survives the difficult view.
