# VideoCom Zoom Bridge

Controls the bridges of VideoCom Zoom Bridge, which brings Zoom participants into your production over NDI. It uses the [Zoom Bridge API](https://documenter.getpostman.com/view/19249171/UVsMuRMq).

## Configuration

- **Address**: the IP address or hostname of the computer that runs Zoom Bridge.
- **Port**: 7890 by default.
- **API key**: the key that is set in Zoom Bridge.

The bridges and participants are read when the module connects. Use **Get bridges** and **Get participants** to read them again after someone joins or leaves.

## Actions

- **Start Bridge** and **Stop Bridge**: choose one of the bridges
- **Start a (new) Bridge**: choose a bridge by its number
- **Pin participant on bridge** and **Remove pinned participant from bridge**
- **Switch mode**: active speaker, gallery or screen sharing
- **Get bridges** and **Get participants**

## Variables

- `bridge_1`: NDI name, resolution and frame rate of the first bridge, and the same for the other bridges
- `participant_1`: name and ID of the first participant, and the same for the other participants
